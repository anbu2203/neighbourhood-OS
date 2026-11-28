-- Neighbourhood OS Starting PostgreSQL + PostGIS Schema
CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TABLE IF NOT EXISTS organisations (
  organisation_id UUID PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  organisation_type VARCHAR(80) NOT NULL,
  parent_organisation_id UUID REFERENCES organisations(organisation_id),
  city VARCHAR(120),
  ward_or_locality VARCHAR(120),
  total_units INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS units (
  unit_id UUID PRIMARY KEY,
  organisation_id UUID NOT NULL REFERENCES organisations(organisation_id) ON DELETE CASCADE,
  block_name VARCHAR(80) NOT NULL DEFAULT 'Main',
  unit_number VARCHAR(50) NOT NULL,
  floor_label VARCHAR(40),
  occupancy_status VARCHAR(50) NOT NULL DEFAULT 'Owner Occupied',
  monthly_dues NUMERIC(12, 2) NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS residents (
  resident_id UUID PRIMARY KEY,
  organisation_id UUID NOT NULL REFERENCES organisations(organisation_id) ON DELETE CASCADE,
  unit_id UUID REFERENCES units(unit_id) ON DELETE SET NULL,
  full_name VARCHAR(160) NOT NULL,
  mobile_number VARCHAR(30) NOT NULL,
  email VARCHAR(160),
  role_type VARCHAR(50) NOT NULL DEFAULT 'Owner',
  verification_status VARCHAR(30) NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS issues (
  issue_id UUID PRIMARY KEY,
  organisation_id UUID NOT NULL REFERENCES organisations(organisation_id) ON DELETE CASCADE,
  scope VARCHAR(24) NOT NULL DEFAULT 'apartment',
  category VARCHAR(80) NOT NULL,
  title VARCHAR(240) NOT NULL,
  description TEXT,
  location_label VARCHAR(180),
  geom GEOMETRY(Point, 4326),
  priority VARCHAR(24) NOT NULL DEFAULT 'Medium',
  status VARCHAR(32) NOT NULL DEFAULT 'Reported',
  visibility VARCHAR(32) NOT NULL DEFAULT 'Association Only',
  assigned_to VARCHAR(140),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS transactions (
  transaction_id UUID PRIMARY KEY,
  organisation_id UUID NOT NULL REFERENCES organisations(organisation_id) ON DELETE CASCADE,
  transaction_type VARCHAR(20) NOT NULL,
  category VARCHAR(100) NOT NULL,
  amount NUMERIC(12, 2) NOT NULL,
  approval_status VARCHAR(40) NOT NULL DEFAULT 'Approved',
  notes TEXT,
  transaction_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
