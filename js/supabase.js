import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

export const SUPABASE_URL = "https://lyciwrmqngzyzvimmifk.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Vw62Y3iboW6dOw0Frc5zMQ_nssM8-MV";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
