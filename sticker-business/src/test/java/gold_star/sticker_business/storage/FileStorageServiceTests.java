package gold_star.sticker_business.storage;

import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.mock.web.MockMultipartFile;

class FileStorageServiceTests {

  @TempDir Path storageRoot;

  @Test
  void storesValidSvg() {
    FileStorageService service = new FileStorageService(storageRoot.toString());
    MockMultipartFile file =
        new MockMultipartFile(
            "file",
            "sticker.svg",
            "image/svg+xml",
            "<svg xmlns=\"http://www.w3.org/2000/svg\"><circle r=\"10\"/></svg>"
                .getBytes(StandardCharsets.UTF_8));

    String storedPath = service.storeStickerArtwork(file);

    assertTrue(Files.exists(storageRoot.resolve(storedPath)));
  }

  @Test
  void rejectsMalformedSvg() {
    FileStorageService service = new FileStorageService(storageRoot.toString());
    MockMultipartFile file =
        new MockMultipartFile(
            "file", "sticker.svg", "image/svg+xml", "<svg>".getBytes(StandardCharsets.UTF_8));

    assertThrows(IllegalArgumentException.class, () -> service.storeStickerArtwork(file));
  }

  @Test
  void rejectsXmlWithoutSvgRoot() {
    FileStorageService service = new FileStorageService(storageRoot.toString());
    MockMultipartFile file =
        new MockMultipartFile(
            "file", "sticker.svg", "image/svg+xml", "<document/>".getBytes(StandardCharsets.UTF_8));

    assertThrows(IllegalArgumentException.class, () -> service.storeStickerArtwork(file));
  }

  @Test
  void rejectsDocumentTypeDeclarations() {
    FileStorageService service = new FileStorageService(storageRoot.toString());
    MockMultipartFile file =
        new MockMultipartFile(
            "file",
            "sticker.svg",
            "image/svg+xml",
            ("<!DOCTYPE svg [<!ENTITY example SYSTEM \"file:///example\">]>"
                    + "<svg xmlns=\"http://www.w3.org/2000/svg\">&example;</svg>")
                .getBytes(StandardCharsets.UTF_8));

    assertThrows(IllegalArgumentException.class, () -> service.storeStickerArtwork(file));
  }
}
