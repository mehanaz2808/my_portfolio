import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Experience = {
  id: string;
  company: string;
  role: string;
  location: string;
  start_date: string;
  end_date: string | null;
  highlights: string[];
  technologies: string[];
  display_order: number;
  created_at: string;
};

export type Skill = {
  id: string;
  category: string;
  items: string[];
  display_order: number;
  created_at: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  link: string | null;
  display_order: number;
  created_at: string;
};
