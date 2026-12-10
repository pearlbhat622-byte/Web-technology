-- Database and table schema for GCET Jammu Admissions
-- Run this in phpMyAdmin (SQL tab) or MySQL CLI before submitting admission.php

CREATE DATABASE IF NOT EXISTS `college_db`
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE `college_db`;

CREATE TABLE IF NOT EXISTS `admissions` (
    `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `student_name` VARCHAR(120) NOT NULL,
    `email` VARCHAR(150) NOT NULL,
    `dob` DATE NOT NULL,
    `mobile` VARCHAR(10) NOT NULL,
    `course` VARCHAR(100) NOT NULL,
    `address` VARCHAR(500) NOT NULL,
    `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    INDEX `idx_admissions_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
