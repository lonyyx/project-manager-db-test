import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://jrrvhfwcybjibxkbfeml.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpycnZoZndjeWJqaWJ4a2JmZW1sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUxNjI2MDcsImV4cCI6MjA3MDczODYwN30.pPshq9SLGyWX7mnrmjFRq3TSrEZkopgo7f1fl3_NKys";

export const supabase = createClient(supabaseUrl, supabaseKey);
