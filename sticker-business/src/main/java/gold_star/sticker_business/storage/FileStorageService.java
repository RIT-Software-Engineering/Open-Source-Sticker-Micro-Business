package gold_star.sticker_business.storage;

import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;
import javax.xml.stream.XMLInputFactory;
import javax.xml.stream.XMLStreamConstants;
import javax.xml.stream.XMLStreamException;
import javax.xml.stream.XMLStreamReader;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class FileStorageService {

  private static final String SVG_NAMESPACE = "http://www.w3.org/2000/svg";
  private static final String SVG_CONTENT_TYPE = "image/svg+xml";
  private static final int MAX_SVG_ELEMENTS = 10_000;
  private static final int MAX_SVG_DEPTH = 100;

  // <animate> and <set> can change an href to "javascript:..." after the file loads.
  private static final Set<String> DISALLOWED_ELEMENTS =
      Set.of("script", "foreignobject", "style", "animate", "set");

  private final Path stickerDirectory;

  public FileStorageService(@Value("${app.storage.root:../data}") String storageRoot) {
    stickerDirectory = Path.of(storageRoot).toAbsolutePath().normalize().resolve("stickers");

    try {
      Files.createDirectories(stickerDirectory);
    } catch (IOException exception) {
      throw new UncheckedIOException("Could not create the sticker storage directory.", exception);
    }
  }

  public String storeStickerArtwork(MultipartFile file) {
    if (file == null || file.isEmpty()) {
      throw new IllegalArgumentException("An SVG file is required.");
    }

    String originalFilename = file.getOriginalFilename();

    if (originalFilename == null || !originalFilename.toLowerCase(Locale.ROOT).endsWith(".svg")) {
      throw new IllegalArgumentException("Only SVG files are currently supported.");
    }

    if (!SVG_CONTENT_TYPE.equalsIgnoreCase(file.getContentType())) {
      throw new IllegalArgumentException("File must have the SVG content type.");
    }

    validateSvg(file);

    String storedFilename = UUID.randomUUID() + ".svg";
    Path destination = stickerDirectory.resolve(storedFilename);

    try (InputStream inputStream = file.getInputStream()) {
      Files.copy(inputStream, destination);
    } catch (IOException exception) {
      throw new UncheckedIOException("Could not store the uploaded SVG.", exception);
    }

    return "stickers/" + storedFilename;
  }

  private static void validateSvg(MultipartFile file) {
    try (InputStream inputStream = file.getInputStream()) {
      XMLStreamReader reader = newSecureXmlInputFactory().createXMLStreamReader(inputStream);
      try {
        validateDocument(reader);
      } finally {
        reader.close();
      }
    } catch (XMLStreamException exception) {
      throw new IllegalArgumentException("Uploaded file is not a valid SVG.", exception);
    } catch (IOException exception) {
      throw new UncheckedIOException("Could not read the uploaded SVG.", exception);
    }
  }

  private static XMLInputFactory newSecureXmlInputFactory() {
    XMLInputFactory factory = XMLInputFactory.newInstance();
    factory.setProperty(XMLInputFactory.SUPPORT_DTD, false);
    factory.setProperty(XMLInputFactory.IS_SUPPORTING_EXTERNAL_ENTITIES, false);
    factory.setProperty(XMLInputFactory.IS_NAMESPACE_AWARE, true);
    return factory;
  }

  private static void validateDocument(XMLStreamReader reader) throws XMLStreamException {
    int depth = 0;
    int elementCount = 0;

    while (reader.hasNext()) {
      switch (reader.next()) {
        case XMLStreamConstants.START_ELEMENT -> {
          depth++;
          elementCount++;

          if (elementCount == 1
              && (!"svg".equals(reader.getLocalName())
                  || !SVG_NAMESPACE.equals(reader.getNamespaceURI()))) {
            throw new IllegalArgumentException("Uploaded file is not a valid SVG.");
          }
          if (depth > MAX_SVG_DEPTH) {
            throw new IllegalArgumentException("SVG is nested too deeply.");
          }
          if (elementCount > MAX_SVG_ELEMENTS) {
            throw new IllegalArgumentException("SVG has too many elements.");
          }

          validateElement(reader);
        }
        case XMLStreamConstants.END_ELEMENT -> depth--;
        case XMLStreamConstants.DTD ->
            throw new IllegalArgumentException("SVG must not contain a DOCTYPE.");

        // e.g. <?xml-stylesheet href="..."?>, which can load external CSS.
        case XMLStreamConstants.PROCESSING_INSTRUCTION ->
            throw new IllegalArgumentException("SVG contains a processing instruction.");
        default -> {}
      }
    }
  }

  private static void validateElement(XMLStreamReader reader) {
    String elementName = reader.getLocalName().toLowerCase(Locale.ROOT);
    if (DISALLOWED_ELEMENTS.contains(elementName)) {
      throw new IllegalArgumentException(
          "SVG contains a disallowed <" + elementName + "> element.");
    }

    for (int index = 0; index < reader.getAttributeCount(); index++) {
      String attributeName = reader.getAttributeLocalName(index).toLowerCase(Locale.ROOT);

      if (attributeName.startsWith("on")) {
        throw new IllegalArgumentException(
            "SVG contains an event handler attribute (" + attributeName + ").");
      }

      String value = reader.getAttributeValue(index).trim();
      if ("href".equals(attributeName) && !value.isEmpty() && !value.startsWith("#")) {
        throw new IllegalArgumentException("SVG contains an external resource reference.");
      }
    }
  }
}
