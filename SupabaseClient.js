// Backend Supabase Client

//Load packages
    // Supabase package
const supabaseLibrary = require("@supabase/supabase-js");

//Create a Supabase client
    // create an object with methods for actions on the database
const supabase = supabaseLibrary.createClient(
    // read the Supabase URL from .env file and tells the client where to send requests
    process.env.SUPABASE_URL,
    // read the Supabase API key from .env file and identifies the apps access to Supabase
    process.env.SUPABASE_PUBLISHABLE_KEY
);

// export client to be used in other files
module.exports = supabase;