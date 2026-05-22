-- ==========================================================================
-- Database Schema for Community Sports Club - Landing Page Leads
-- Relational model to store tracking variables and registration inputs
-- ==========================================================================

-- 1. Create the registrations table
CREATE TABLE IF NOT EXISTS registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    parent_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    phone VARCHAR(30) NOT NULL,
    converted_variant CHAR(1) NOT NULL, -- Stores 'A' or 'B' for analysis
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Index optimization for high-traffic analytical queries (Marketing CRO Focus)
CREATE INDEX idx_variant ON registrations(converted_variant);

-- 3. Analytical Query Example: How the marketing team extracts conversion data
-- This query computes total leads and conversion distributions per variant
SELECT 
    converted_variant AS ab_group,
    COUNT(*) AS total_leads,
    MIN(created_at) AS experiment_start,
    MAX(created_at) AS latest_lead
FROM 
    registrations
GROUP BY 
    converted_variant;