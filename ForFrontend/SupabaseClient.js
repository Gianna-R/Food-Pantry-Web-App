// Creates a shared client for frontend authentication and session management

// import createClient from Supabase
import { createClient } from "@supabase/supabase-js";

// create and export client
const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);
export default supabase;
