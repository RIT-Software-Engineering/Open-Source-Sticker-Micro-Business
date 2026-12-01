-- defaults to innoDB in case future changes to mySQL
CREATE TABLE IF NOT EXISTS `account` (
    `id` INT NOT NULL AUTO_INCREMENT,
    `username` VARCHAR(255),
    `password_hash` VARCHAR(255),
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `permission_type` (
    `id` INT NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(255),
    PRIMARY KEY (`id`),
    UNIQUE KEY `UK_PermissionType_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `permission` (
    `id` INT NOT NULL AUTO_INCREMENT,
    `permission_type_id` INT,
    PRIMARY KEY (`id`),
    KEY `IDX_Permission_permissionTypeId` (`permission_type_id`),
    CONSTRAINT `FK_Permission_permissionType`
        FOREIGN KEY (`permission_type_id`) REFERENCES `permission_type` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `user_permission` (
    `user_id` INT NOT NULL,
    `permission_id` INT NOT NULL,
    PRIMARY KEY (`user_id`, `permission_id`),
    KEY `IDX_UserPermission_permissionId` (`permission_id`),
    CONSTRAINT `FK_UserPermission_user`
        FOREIGN KEY (`user_id`) REFERENCES `account` (`id`),
    CONSTRAINT `FK_UserPermission_permission`
        FOREIGN KEY (`permission_id`) REFERENCES `permission` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `tag` (
    `id` INT NOT NULL AUTO_INCREMENT,
    `label` VARCHAR(255),
    PRIMARY KEY (`id`),
    UNIQUE KEY `UK_Tag_label` (`label`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `sticker` (
    `id` INT NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(255),
    `length` DOUBLE NOT NULL,
    `width` DOUBLE NOT NULL,
    `desc` VARCHAR(255),
    `svg_path` VARCHAR(255),
    `active` BIT(1) NOT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `sticker_sheets` (
    `id` INT NOT NULL AUTO_INCREMENT,
    `file_path` VARCHAR(255),
    `sticker_idsjson` VARCHAR(255),
    `sticker_ids` VARCHAR(255),
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `placed_order` (
    `id` INT NOT NULL AUTO_INCREMENT,
    `customer_id` INT,
    `placement_timestamp` DATETIME(6) NOT NULL,
    `status` ENUM('ACCEPTED','CANCELLED','CUT','DENIED','IN_PROGRESS','PRINTED','SHIPPED','SUBMITTED'),
    `addressjson` VARCHAR(255),
    `note` VARCHAR(255),
    `address` VARCHAR(255),
    PRIMARY KEY (`id`),
    KEY `IDX_PlacedOrder_customerId` (`customer_id`),
    CONSTRAINT `FK_PlacedOrder_customer`
        FOREIGN KEY (`customer_id`) REFERENCES `account` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `order_items` (
    `id` INT NOT NULL AUTO_INCREMENT,
    `order_id` INT,
    `sheet_id` INT,
    `quantity` INT NOT NULL,
    PRIMARY KEY (`id`),
    KEY `IDX_OrderItems_orderId` (`order_id`),
    KEY `IDX_OrderItems_sheetId` (`sheet_id`),
    CONSTRAINT `FK_OrderItems_order`
        FOREIGN KEY (`order_id`) REFERENCES `placed_order` (`id`),
    CONSTRAINT `ORDER_ITEMS_STICKER_SHEET_ID_FK`
        FOREIGN KEY (`sheet_id`) REFERENCES `sticker_sheets` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `order_items_status` (
    `id` INT NOT NULL AUTO_INCREMENT,
    `order_items_id` INT,
    `complete` BIT(1) NOT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `UK_OrderItemsStatus_orderItemsId` (`order_items_id`),
    CONSTRAINT `ORDER_ITEMS_STATUS_ORDER_ITEMS_ID_FK`
        FOREIGN KEY (`order_items_id`) REFERENCES `order_items` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `order_updates` (
    `id` INT NOT NULL AUTO_INCREMENT,
    `order_id` INT,
    `timestamp` DATETIME(6),
    `order_type` TINYINT,
    PRIMARY KEY (`id`),
    KEY `IDX_OrderUpdates_orderId` (`order_id`),
    CONSTRAINT `FK_OrderUpdates_order`
        FOREIGN KEY (`order_id`) REFERENCES `placed_order` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `collection` (
    `id` INT NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(255),
    PRIMARY KEY (`id`),
    UNIQUE KEY `UK_Collection_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `collection_items` (
    `id` INT NOT NULL AUTO_INCREMENT,
    `sticker_id` INT,
    `collection_id` INT,
    PRIMARY KEY (`id`),
    KEY `IDX_CollectionItems_stickerId` (`sticker_id`),
    KEY `IDX_CollectionItems_collectionId` (`collection_id`),
    CONSTRAINT `COLLECTION_ITEMS_STICKER_ID_FK`
        FOREIGN KEY (`sticker_id`) REFERENCES `sticker` (`id`),
    CONSTRAINT `COLLECTION_ITEMS_COLLECTION_ID_FK`
        FOREIGN KEY (`collection_id`) REFERENCES `collection` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `tag_items` (
    `id` INT NOT NULL AUTO_INCREMENT,
    `tag_id` INT,
    `sticker_id` INT,
    PRIMARY KEY (`id`),
    KEY `IDX_TagItems_tagId` (`tag_id`),
    KEY `IDX_TagItems_stickerId` (`sticker_id`),
    CONSTRAINT `TAG_ITEMS_TAG_ID_FK`
        FOREIGN KEY (`tag_id`) REFERENCES `tag` (`id`),
    CONSTRAINT `TAG_ITEMS_STICKER_ID_FK`
        FOREIGN KEY (`sticker_id`) REFERENCES `sticker` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `account_seq` (`next_val` BIGINT);
INSERT INTO `account_seq` (`next_val`) SELECT 1
WHERE NOT EXISTS (SELECT 1 FROM `account_seq`);

CREATE TABLE IF NOT EXISTS `permission_seq` (`next_val` BIGINT);
INSERT INTO `permission_seq` (`next_val`) SELECT 1
WHERE NOT EXISTS (SELECT 1 FROM `permission_seq`);

CREATE TABLE IF NOT EXISTS `permission_type_seq` (`next_val` BIGINT);
INSERT INTO `permission_type_seq` (`next_val`) SELECT 1
WHERE NOT EXISTS (SELECT 1 FROM `permission_type_seq`);

CREATE TABLE IF NOT EXISTS `tag_seq` (`next_val` BIGINT);
INSERT INTO `tag_seq` (`next_val`) SELECT 1
WHERE NOT EXISTS (SELECT 1 FROM `tag_seq`);

CREATE TABLE IF NOT EXISTS `sticker_seq` (`next_val` BIGINT);
INSERT INTO `sticker_seq` (`next_val`) SELECT 1
WHERE NOT EXISTS (SELECT 1 FROM `sticker_seq`);

CREATE TABLE IF NOT EXISTS `sticker_sheets_seq` (`next_val` BIGINT);
INSERT INTO `sticker_sheets_seq` (`next_val`) SELECT 1
WHERE NOT EXISTS (SELECT 1 FROM `sticker_sheets_seq`);

CREATE TABLE IF NOT EXISTS `placed_order_seq` (`next_val` BIGINT);
INSERT INTO `placed_order_seq` (`next_val`) SELECT 1
WHERE NOT EXISTS (SELECT 1 FROM `placed_order_seq`);

CREATE TABLE IF NOT EXISTS `order_items_seq` (`next_val` BIGINT);
INSERT INTO `order_items_seq` (`next_val`) SELECT 1
WHERE NOT EXISTS (SELECT 1 FROM `order_items_seq`);

CREATE TABLE IF NOT EXISTS `order_items_status_seq` (`next_val` BIGINT);
INSERT INTO `order_items_status_seq` (`next_val`) SELECT 1
WHERE NOT EXISTS (SELECT 1 FROM `order_items_status_seq`);

CREATE TABLE IF NOT EXISTS `order_updates_seq` (`next_val` BIGINT);
INSERT INTO `order_updates_seq` (`next_val`) SELECT 1
WHERE NOT EXISTS (SELECT 1 FROM `order_updates_seq`);

CREATE TABLE IF NOT EXISTS `collection_seq` (`next_val` BIGINT);
INSERT INTO `collection_seq` (`next_val`) SELECT 1
WHERE NOT EXISTS (SELECT 1 FROM `collection_seq`);

CREATE TABLE IF NOT EXISTS `collection_items_seq` (`next_val` BIGINT);
INSERT INTO `collection_items_seq` (`next_val`) SELECT 1
WHERE NOT EXISTS (SELECT 1 FROM `collection_items_seq`);

CREATE TABLE IF NOT EXISTS `tag_items_seq` (`next_val` BIGINT);
INSERT INTO `tag_items_seq` (`next_val`) SELECT 1
WHERE NOT EXISTS (SELECT 1 FROM `tag_items_seq`);
