// ready for test 1
// Handles volunteer account creation for authenticated general users

// load express and create a router
const express = require("express");
const router = express.Router();

// Import authenticateUser function from Authentication.js
const authenticateUser = require("./Authentication");
// Import Supabase client from SupabaseClient.js
const { createUserClient } = require("./SupabaseClientB.js");
// Import validateRequestBody function  from ValidationFunctions.js
const { validateRequestBody } = require("./ValidationFunctions.js");

// Require authentication in the POST route to create a volunteer account
router.post("/volunteer", authenticateUser, validateRequestBody, async (req, res) => {

   // save form fields from req body to variables
   let signedName = req.body.signedname;
   const agree = req.body.agree;

   // check if agree isn't true (true = user checked the box)
   if (agree !== true){
        // send error to terminal
        console.log("User did not agree to the terms and conditions.");
        // stop and send error to frontend
        return res.status(400).send("You must agree to the terms and conditions.");
   }

   // check signedName type
   if (typeof signedName !== "string"){
        // send error to terminal
        console.log("Signed name is not a string.");   
        // stop and send error to frontend
        return res.status(400).send("Please provide a first and last name.");
   }

   // trim whitespace
   signedName = signedName.trim();

   // check signedName length
   if (signedName.length === 0 || signedName.length > 100){
        // send error to terminal
        console.log("Signed name is empty or too long.");
        // stop and send error to frontend
        return res.status(400).send("Please provide a first and last name.");
   }

   // check if signedName is just alphabetic characters
   const signedNameRegEx = /^[A-Za-z ]+$/;
   if (!signedNameRegEx.test(signedName)){
        // send error to terminal
        console.log("Signed name contains invalid characters.");
        // stop and send error to frontend
        return res.status(400).send("Please provide a valid first and last name.");
   }

   // create a database client for this authenticated request using SupabaseClient.js and the verified token from req.accessToken
   const userSupabase = createUserClient(req.accessToken);

   // figure out the version of the volunteer waiver (needs more code later but fine for now)
   const waiverVersion = "volunteer-waiver-version-1";

   try {
     // wait for Supabase to save the volunteer record using client
     const result = await userSupabase
          .from("Volunteers")
          .insert({
             // link the record to the verified user
            auth_user_id: req.user.id,

            // save the validated name and agreement/waiver acceptance
            signed_name: signedName,
            agreement_accepted: agree,
            agreement_version: waiverVersion

            // (the database automatically creates id and accepted_at)
          });

     // handle errors from Supabase
     if (result.error) {
          // send error to terminal
          console.error("Volunteer creation failed:", result.error.message);

        // postgreSQL code 23505 means a unique-value rule was violated
        if (result.error.code === "23505") {
            // send error to the frontend
            return res.status(409).send(
                "You already have a volunteer account."
            );
        }

        // stop if another database error prevented creation
        return res.status(500).send(
            "Unable to create volunteer account."
        );
   }

    // send success message to frontend if database insert succeeds
    return res.status(201).send(
        "Your volunteer account has been created."
    );
} catch (error) {
    // handle unexpected failures by sending error to terminal
    console.error("Unexpected error during volunteer account creation.");

    // and send error to frontend
    return res.status(500).send(
        "Unable to create volunteer account. Please try again later."
    );
}

});

// export the router to be used in other files
module.exports = router;