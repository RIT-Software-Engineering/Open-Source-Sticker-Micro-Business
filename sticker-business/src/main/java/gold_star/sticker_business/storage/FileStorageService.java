package gold_star.sticker_business.storage;

import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Locale;
import java.util.UUID;
import javax.xml.XMLConstants;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import javax.xml.parsers.ParserConfigurationException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.xml.sax.SAXException;
import org.xml.sax.helpers.DefaultHandler;

@Service
public class FileStorageService {

  private static final String SVG_NAMESPACE = "http://www.w3.org/2000/svg";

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

  private void validateSvg(MultipartFile file) {
    DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
    factory.setNamespaceAware(true);

    try {
      factory.setFeature(XMLConstants.FEATURE_SECURE_PROCESSING, true);
      factory.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
      factory.setAttribute(XMLConstants.ACCESS_EXTERNAL_DTD, "");
      factory.setAttribute(XMLConstants.ACCESS_EXTERNAL_SCHEMA, "");

      Document document;
      try (InputStream inputStream = file.getInputStream()) {
        DocumentBuilder builder = factory.newDocumentBuilder();
        builder.setErrorHandler(new DefaultHandler());
        document = builder.parse(inputStream);
      }

      Element root = document.getDocumentElement();
      if (!"svg".equals(root.getLocalName()) || !SVG_NAMESPACE.equals(root.getNamespaceURI())) {
        throw new IllegalArgumentException("Uploaded file is not a valid SVG.");
      }
      // server/parser setup issue
    } catch (ParserConfigurationException exception) {
      throw new IllegalStateException("Could not initialize the SVG parser.", exception);
      // bad svg file
    } catch (SAXException exception) {
      throw new IllegalArgumentException("Uploaded file is not a valid SVG.", exception);
    } catch (IOException exception) {
      throw new UncheckedIOException("Could not read the uploaded SVG.", exception);
    }
  }
}
