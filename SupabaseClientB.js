// ready for test 1
// Creates Supabase clients for backend authentication and database requests.

const { createClient } = require("@supabase/supabase-js");

// backend authentication settings to disable session storage, automatic token refresh, and login detection from URLs.
const authOptions = {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false
};

// client used for signup and explicit token verification.
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_PUBLISHABLE_KEY,
    { auth: authOptions }
);

// a function to create a different database client using the current user's verified token.
function createUserClient(accessToken) {
    return createClient(
        process.env.SUPABASE_URL,
        process.env.SUPABASE_PUBLISHABLE_KEY,
        {
            auth: authOptions,
            global: {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            }
        }
    );
}

// export the shared client and the client-creation function so they can be used in other files.
module.exports = { supabase, createUserClient };