/*
  # Portfolio Database Schema

  1. New Tables
    - `projects`
      - `id` (uuid, primary key)
      - `title` (text) - Project name
      - `description` (text) - Project details
      - `technologies` (text[]) - Array of technologies used
      - `link` (text) - Project URL
      - `display_order` (integer) - Display order
      - `created_at` (timestamptz)
    
    - `experiences`
      - `id` (uuid, primary key)
      - `company` (text) - Company name
      - `role` (text) - Job title
      - `location` (text) - Work location
      - `start_date` (text) - Start date
      - `end_date` (text) - End date (nullable for current roles)
      - `highlights` (text[]) - Array of achievements
      - `technologies` (text[]) - Technologies used
      - `display_order` (integer) - Display order
      - `created_at` (timestamptz)
    
    - `skills`
      - `id` (uuid, primary key)
      - `category` (text) - Skill category
      - `items` (text[]) - Array of skills
      - `display_order` (integer) - Display order
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access (portfolio is publicly viewable)
*/

CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  technologies text[] DEFAULT '{}',
  link text,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS experiences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company text NOT NULL,
  role text NOT NULL,
  location text NOT NULL,
  start_date text NOT NULL,
  end_date text,
  highlights text[] DEFAULT '{}',
  technologies text[] DEFAULT '{}',
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL,
  items text[] DEFAULT '{}',
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view projects"
  ON projects FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public can view experiences"
  ON experiences FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public can view skills"
  ON skills FOR SELECT
  TO anon
  USING (true);