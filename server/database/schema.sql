CREATE DATABASE IF NOT EXISTS lead_management;
USE lead_management;

CREATE TABLE leads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  lead_id VARCHAR(10) UNIQUE NOT NULL,
  practice_name VARCHAR(255) NOT NULL,
  dba_name VARCHAR(255),
  group_npi VARCHAR(20),
  tax_id VARCHAR(20),
  address VARCHAR(255),
  city VARCHAR(100),
  state VARCHAR(10) NOT NULL,
  zip_code VARCHAR(10),
  contact_person VARCHAR(255) NOT NULL,
  designation VARCHAR(100),
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(255) NOT NULL,
  specialty VARCHAR(100) NOT NULL,
  number_of_providers INT,
  platform VARCHAR(100),
  average_collection DECIMAL(12,2),
  lead_source VARCHAR(100) NOT NULL,
  service_type VARCHAR(100) NOT NULL,
  lead_status VARCHAR(50) NOT NULL DEFAULT 'Open',
  stage VARCHAR(50) NOT NULL DEFAULT 'New',
  priority VARCHAR(20) NOT NULL DEFAULT 'Medium',
  sales_rep VARCHAR(50) NOT NULL,
  created_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_date DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE communications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  lead_id INT NOT NULL,
  activity_type VARCHAR(50) NOT NULL,
  note TEXT NOT NULL,
  activity_date DATE NOT NULL,
  next_follow_up_date DATE,
  follow_up_status VARCHAR(50),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE
);