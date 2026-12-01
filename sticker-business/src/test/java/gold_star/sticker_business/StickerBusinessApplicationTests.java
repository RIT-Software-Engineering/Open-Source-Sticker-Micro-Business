package gold_star.sticker_business;

import gold_star.sticker_business.entities.CollectionItems;
import gold_star.sticker_business.entities.Order;
import gold_star.sticker_business.entities.OrderItems;
import gold_star.sticker_business.entities.OrderItemsStatus;
import gold_star.sticker_business.entities.OrderUpdates;
import gold_star.sticker_business.entities.Permission;
import gold_star.sticker_business.entities.PermissionType;
import gold_star.sticker_business.entities.Sticker;
import gold_star.sticker_business.entities.StickerSheets;
import gold_star.sticker_business.entities.Tag;
import gold_star.sticker_business.entities.TagItems;
import gold_star.sticker_business.entities.User;
import jakarta.persistence.SchemaValidationException;
import org.hibernate.jpa.HibernatePersistenceConfiguration;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
class StickerBusinessApplicationTests {
  @Test
  void contextLoads() {}

  @Test
  void dataSchemaValidates() throws SchemaValidationException {
    try (var sessionFactory = persistenceConfiguration().createEntityManagerFactory()) {
      sessionFactory.getSchemaManager().validate();
    }
  }

  private static HibernatePersistenceConfiguration persistenceConfiguration() {
    return new HibernatePersistenceConfiguration("Test")
        .jdbcDriver(System.getenv().getOrDefault("HIBERNATE_TEST_JDBC_DRIVER", "org.h2.Driver"))
        .jdbcUrl(
            System.getenv()
                .getOrDefault(
                    "HIBERNATE_TEST_JDBC_URL",
                    "jdbc:h2:mem:myDb;DB_CLOSE_DELAY=-1;NON_KEYWORDS=KEY,VALUE"))
        .jdbcUsername(System.getenv().getOrDefault("HIBERNATE_TEST_JDBC_USERNAME", "sa"))
        .jdbcPassword(System.getenv().getOrDefault("HIBERNATE_TEST_JDBC_PASSWORD", ""))
        .property(
            "hibernate.physical_naming_strategy",
            "org.hibernate.boot.model.naming.CamelCaseToUnderscoresNamingStrategy")
        .managedClasses(
            gold_star.sticker_business.entities.Collection.class,
            CollectionItems.class,
            Order.class,
            OrderItems.class,
            OrderItemsStatus.class,
            OrderUpdates.class,
            Permission.class,
            PermissionType.class,
            Sticker.class,
            StickerSheets.class,
            Tag.class,
            TagItems.class,
            User.class);
  }
}
