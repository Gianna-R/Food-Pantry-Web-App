// Express Server with Supabase Integration

//Load packages
    // Supabase package
const supabaseLibrary = require("@supabase/supabase-js");
    // Express package
const express = require("express");

//Create a Supabase client
    // create an object with methods for actions on the database
const supabase = supabaseLibrary.createClient(
    // read the Supabase URL from .env file and tells the client where to send requests
    process.env.SUPABASE_URL,
    // read the Supabase API key from .env file and identifies the apps access to Supabase
    process.env.SUPABASE_PUBLISHABLE_KEY
);

//Create application using express
const app = express();
//Set the port to listen on
const port = 3000;
//Prepare express to read the general account data from the front end
app.use(express.json());

// A function to validate first and last name inputs
function validateName(value, fieldLabel){
    // check that value is a string
    if (typeof value !== "string"){
        // stop and return error object with field label and message
        return {error: `${fieldLabel} must be a string.`};
    }

    // trim whitespace
    value = value.trim();

    // check that value has between 1 and 25 characters
    if (value.length > 25 || value.length === 0){
        // stop and return error object with field label and message
        return {error: `${fieldLabel} must be between 1 and 25 characters.`};
    }

    // check that value has only uppercase or lowercase letters
    const nameRegEx = /^[a-zA-Z]+$/;
    if (!nameRegEx.test(value)){
        // stop and return error object with field label and message
        return {error: `${fieldLabel} must contain only uppercase or lowercase letters.`};
    }

    //return trimmed value if it passes all validation checks
    return {value: value};
}

// A Route that waits to receive the general account data in req body
app.post("/api/accounts", async (req, res) => {

    //Request Validation
    // check if req body exists
    if (req.body === undefined){
        // send error to terminal
        console.log("req body for general account doesn't exist");
        // exit request handler and send bad req message to frontend
        return res.status(400).send("Unable to create account");
    }

    // check if req body is an object
    if (typeof req.body !== "object" || req.body === null){
        // send error message to terminal
        console.log("req body for general account is not an object");
        // exit request handler and send bad req message to frontend
        return res.status(400).send("Unable to create account");
    }

    // check if req body is not an array
    if (Array.isArray(req.body)){
        // send error message to terminal
        console.log("req body for general account is an array");
        // exit request handler and send bad req message to frontend
        return res.status(400).send("Unable to create account");
    }

    // Variables to hold data received from the frontend
    let firstName = req.body.firstNameInput;
    let lastName = req.body.lastNameInput;
    let email = req.body.emailInput;
    let phoneNumber = req.body.phoneNumberInput;
    let preferredSelection = req.body.preferredSelection;
    const password = req.body.passwordInput;

    //Validate first and last name inputs using function validateName
    // call the function on name variables and store result in result variables
    const firstNameResult = validateName(firstName, "First Name");
    const lastNameResult = validateName(lastName, "Last Name");

    // check if the result variables have an error, send error message to frontend if found
    if (firstNameResult.error){
        return res.status(400).send(firstNameResult.error);
    }
    if (lastNameResult.error){
        return res.status(400).send(lastNameResult.error);
    }

    // if result variables don't have an error, save the value in result variable to original name variables
    firstName = firstNameResult.value;
    lastName = lastNameResult.value;

    // Send the received values (besides password) in the terminal
    console.log("General account data received:", firstName, lastName, email, phoneNumber, preferredSelection);

    // Send general account information to Supabase auth and wait for a response
    const result = await supabase.auth.signUp({
           //send email to be stored and password to be hashed and stored
           email: email,
           password: password,
           //send additional user metadata to be stored in a raw_user_meta_data field
           options: {
               data: {
                   first_name: firstName,
                   last_name: lastName,
                   phone_number: phoneNumber,
                   preferred_selection: preferredSelection
               }
           }
        })

    // Added a query in Supabase called, "Create General User Function and Trigger" which Creates a function and a 
    // trigger that automatically add a profile to the General Users table whenever a new user is inserted into the 
    // auth.users table during signup.

    //Check if there was an error when creating the account
    if (result.error) {
        // send error message to the terminal
        console.log("Error creating account", result.error.message);
        // send the error response to front end and stop the handler
        return res.status(400).send("Unable to create account.");
    }

    // send a response to front end if the account was created successfully
    res.send("Signup request accepted. Please check your email to confirm your account.");
})

//Set up a route to handle GET requests to root URL
    // req = incoming request object, res = send a response object
app.get("/", (req, res) => {
    // send hello world back to the browser
    res.send("Hello World!");
})

//Listen for incoming requests on the port
app.listen(port, () => {
    console.log(`Application running on port ${port}`);
})