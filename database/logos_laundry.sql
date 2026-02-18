-- ============================================
-- LOGOS LAUNDRY - Database Schema
-- Import file ini di phpMyAdmin
-- ============================================

-- Buat database
CREATE DATABASE IF NOT EXISTS `logos_laundry`
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE `logos_laundry`;

-- ============================================
-- 1. TABEL ADMIN
-- ============================================
CREATE TABLE `admins` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(50) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `name` VARCHAR(100) NOT NULL DEFAULT 'Admin',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Insert default admin (password: logos2026)
-- Untuk production, gunakan bcrypt hash
INSERT INTO `admins` (`username`, `password`, `name`) VALUES
('admin', 'logos2026', 'Admin LOGOS');

-- ============================================
-- 2. TABEL CUSTOMERS
-- ============================================
CREATE TABLE `customers` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(20) NOT NULL UNIQUE,
  `address` TEXT,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================
-- 3. TABEL SERVICE CATEGORIES
-- ============================================
CREATE TABLE `service_categories` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(50) NOT NULL UNIQUE,
  `icon` VARCHAR(50) DEFAULT NULL,
  `description` TEXT
) ENGINE=InnoDB;

-- Insert kategori layanan
INSERT INTO `service_categories` (`name`, `icon`, `description`) VALUES
('Kiloan', 'ShoppingBag', 'Solusi hemat untuk pakaian sehari-hari. Minimal 3kg.'),
('Satuan', 'Shirt', 'Perawatan detail untuk pakaian spesial Anda.'),
('Karpet & Bedcover', 'Archive', 'Cuci bersih mendalam, bebas tungau dan debu.'),
('Sepatu & Tas', 'Scissors', 'Treatment khusus untuk sepatu dan tas kesayangan.');

-- ============================================
-- 4. TABEL SERVICES
-- ============================================
CREATE TABLE `services` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `category_id` INT NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `price` INT NOT NULL DEFAULT 0,
  `unit` VARCHAR(20) NOT NULL DEFAULT 'pcs',
  `is_active` TINYINT(1) DEFAULT 1,
  FOREIGN KEY (`category_id`) REFERENCES `service_categories`(`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- Insert semua layanan (sesuai OrderContext.jsx)
INSERT INTO `services` (`category_id`, `name`, `price`, `unit`) VALUES
-- Kiloan (category_id = 1)
(1, 'Cuci Kiloan Reguler (2 Hari)', 7000, 'kg'),
(1, 'Cuci Kiloan Express (1 Hari)', 10000, 'kg'),
(1, 'Cuci Kiloan Kilat (6 Jam)', 15000, 'kg'),

-- Satuan (category_id = 2)
(2, 'Kemeja / Kaos', 15000, 'pcs'),
(2, 'Celana Panjang', 20000, 'pcs'),
(2, 'Jaket / Hoodie', 25000, 'pcs'),
(2, 'Jas / Blazer', 35000, 'stell'),
(2, 'Gaun / Dress', 45000, 'pcs'),

-- Karpet & Bedcover (category_id = 3)
(3, 'Bedcover Kecil', 25000, 'pcs'),
(3, 'Bedcover Besar', 35000, 'pcs'),
(3, 'Sprei Set', 15000, 'set'),
(3, 'Karpet Tipis', 15000, 'm²'),

-- Sepatu & Tas (category_id = 4)
(4, 'Cuci Sepatu Fast Clean', 25000, 'pasang'),
(4, 'Cuci Sepatu Deep Clean', 40000, 'pasang'),
(4, 'Cuci Tas Kecil', 30000, 'pcs'),
(4, 'Cuci Tas Besar', 45000, 'pcs');

-- ============================================
-- 5. TABEL ORDERS
-- ============================================
CREATE TABLE `orders` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `order_code` VARCHAR(20) NOT NULL UNIQUE,
  `customer_id` INT NOT NULL,
  `total` INT NOT NULL DEFAULT 0,
  `status` VARCHAR(30) NOT NULL DEFAULT 'Pesanan Diterima',
  `notes` TEXT,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`customer_id`) REFERENCES `customers`(`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- 6. TABEL ORDER ITEMS
-- ============================================
CREATE TABLE `order_items` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `order_id` INT NOT NULL,
  `service_id` INT NOT NULL,
  `qty` INT NOT NULL DEFAULT 1,
  `price` INT NOT NULL DEFAULT 0,
  `subtotal` INT NOT NULL DEFAULT 0,
  FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (`service_id`) REFERENCES `services`(`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- 7. TABEL ORDER TIMELINE
-- ============================================
CREATE TABLE `order_timeline` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `order_id` INT NOT NULL,
  `status` VARCHAR(30) NOT NULL,
  `timestamp` DATETIME DEFAULT NULL,
  `is_active` TINYINT(1) DEFAULT 0,
  FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- 8. TABEL SETTINGS
-- ============================================
CREATE TABLE `settings` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `setting_key` VARCHAR(50) NOT NULL UNIQUE,
  `setting_value` TEXT,
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Insert default settings
INSERT INTO `settings` (`setting_key`, `setting_value`) VALUES
('fonnte_token', ''),
('owner_phone', '089530718413');
