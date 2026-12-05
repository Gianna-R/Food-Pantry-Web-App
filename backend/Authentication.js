// ready for test 1
// Verifies Supabase authentication before allowing access to protected routes

// Import Supabase client from SupabaseClient.js
const { supabase } = require("./SupabaseClientB");

// Function to authenticate user
async function authenticateUser(req, res, next) {

    // read the authorization header from the request
    const authHeader = req.get("Authorization");

    // check if the authorization header is missing
    if (authHeader === undefined){

        // send error to terminal
        console.error("Authorization header is missing.");

        // stop and send error to frontend
        return res.status(401).send("Please log in to continue.");
    }

    // trim and split header(where there one or more whitespace) into parts
    const authParts = authHeader.trim().split(/\s+/);

    // check if the header is in the correct format (should be "Bearer <token>")
    if (authParts.length !== 2 || authParts[0].toLowerCase() !== "bearer") {

        // send error to terminal
        console.error("Invalid authorization header format.");

        // stop and send error to frontend
        return res.status(401).send("Unable to verify your login.");
    }

    // retrieve the token from the header
    const token = authParts[1];

    // verify the token with Supabase
    try {
        const result = await supabase.auth.getUser(token);

    // check if Supabase returned an error or no user
    if (result.error || !result.data?.user) {

        // send error to terminal
        console.error("Supabase authentication failed:", 
            result.error?.message ?? "No user returned.");

        // stop and send error to frontend
        return res.status(401).send("Unable to verify your login.");
    }

    // If the token if valid and user exists, save the verified user in req.user
    req.user = result.data.user;
    // make the  token available to protected route handlers (volunteer account creation)
    req.accessToken = token;

    // catch any unexpected errors during the authentication process
    } catch (error) {
        // send error to terminal
        console.error("Unexpected error during authentication.");

        // stop and send a generic error message to frontend
        return res.status(500).send("Unable to verify your login right now. Please try again later.");
    }

    // call next() to continue on protected route
    next();

}

// Export the authenticateUser function for use in other files
module.exports = authenticateUser;
