// Creates a shared client for frontend authentication and session management

// import createClient from Supabase
import { createClient } from "@supabase/supabase-js";

// create and export client
const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
    // When navigating to new page, the persist session line 
    //ensures that the user stays logged in when refreshing/navigating from page to page.
      persistSession: true,
      //Ensures that when a user closes the browser tab, they are automatically logged out instead of staying logged in.
      storage: window.sessionStorage,
      //
      autoRefreshToken: true,
    },
  },
);
export default supabase;
