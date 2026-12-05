//ready for test 1
// Express Server with Supabase Integration

// Express package
const express = require("express");

// Import validation functions from ValidationFunctions.js
const { validateName, validateContact, validateRequestBody, validatePassword } = require("./ValidationFunctions.js");
// Import Supabase client from SupabaseClient.js
const { supabase } = require("./SupabaseClientB");
// Import volunteer account route from VolunteerAccounts.js
const volunteerRoutes = require("./VolunteerAccounts");
const cors = require("cors");
//Create application using express
const app = express();
//Set the port to listen on
const port = 3000;
// Replace with your frontend URL
app.use(cors({
    origin: "http://localhost:5173", 
}))
//Prepare express to read the general account data from the front end
app.use(express.json());
// Use the volunteer account route for any requests to /volunteer
app.use(volunteerRoutes);

// A route that waits to receive the general account data in req body and validates req body
app.post("/api/accounts", validateRequestBody, async (req, res) => {

    // Variables to hold data received from the frontend
    let firstName = req.body.firstNameInput;
    let lastName = req.body.lastNameInput;
    let email = req.body.emailInput;
    let phoneNumber = req.body.phoneNumberInput;
    let preferredSelection = req.body.preferredSelection;
    const password = req.body.passwordInput;
    const verifyPassword = req.bofy.verifyPasswordInput;

    //Validate first and last name inputs using function validateName
    // call the function on name variables and store result in result variables
    const firstNameResult = validateName(firstName, "First Name");
    const lastNameResult = validateName(lastName, "Last Name");
    // check if the result variables have an error, send error message to frontend if found
    if (firstNameResult.error){
        console.log(firstNameResult.error);
        return res.status(400).send("Please enter a valid first name.");
    }
    if (lastNameResult.error){
        console.log(lastNameResult.error);
        return res.status(400).send("Please enter a valid last name.");
    }
    // if result variables don't have an error, save the value in result variable to original name variables
    firstName = firstNameResult.value;
    lastName = lastNameResult.value;
    //Validate both password inputs using function validatePassword
    // call the function on password variables and store result in result variables
    const passwordResult = validatePassword(password, "First Password Entry")
    const verifyPasswordResult = validatePassword(verifyPassword, "Verify Password Entry")

    // check if the result variables have an error, send error message to frontend if found
    if (passwordResult.error){
        console.log(passwordResult.error);
        return res.status(400).send("Please enter a valid password.");
    }
    if (verifyPasswordResult.error){
        console.log(verifyPasswordResult.error);
        return res.status(400).send("Please enter valid passwords that match.");
    }
    //check if verifyPasswordResult matches password if they pass all other validation.
    if(verifyPassword !== password){
        //send error message to terminal
        console.log("Passwords do not match.");
        // stop and send error message to frontend
        return res.status(400).send("Passwords do not match.");
    }

    //Validate preferred selection and phone number inputs using function validateContact
    // call the function on preferred selection and phone number variables and store result in contactResult variable
    const contactResult = validateContact(preferredSelection, phoneNumber);
    // check if the result variable has an error, send error message to frontend if found
    if (contactResult.error){
        console.log(contactResult.error);
        return res.status(400).send("Please enter a valid phone number.");
    }
    // if result variable doesn't have an error, save the value in result variable to original phone number variable
    phoneNumber = contactResult.phoneNumber;
    preferredSelection = contactResult.preferredSelection;

    //Validate email input
    // check if email is a string
    if (typeof email !== "string"){
        // send error message to terminal
        console.log("Email type is not a string.");
        // exit request handler and send error message to frontend
        return res.status(400).send("Please enter a valid email address.");
    }
    // trim whitespace
    email = email.trim();
    // check if email has between 1 and 100 characters
    if (email.length > 100 || email.length === 0){
        // send error message to terminal
        console.log("Email length is not between 1 and 100 characters.");
        // exit request handler and send error message to frontend
        return res.status(400).send("Please enter a valid email address.");
    }
    // check if email is in a valid format
    const emailRegEx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegEx.test(email)){
        // send error message to terminal
        console.log("Invalid email address format.");
        // exit request handler and send error message to frontend
        return res.status(400).send("Please enter a valid email address.");
    }

    //Validate password input
    // check if password is a string
    if (typeof password !== "string"){
        // send error message to terminal
        console.log("Password type is not a string.");
        // exit request handler and send error message to frontend
        return res.status(400).send("Your password does not meet all requirements.");
    }
    // check if password is between 10 and 64 characters
    if (password.length < 10 || password.length > 64){
        // send error message to terminal
        console.log("Password length is not between 10 and 64 characters.");
        // exit request handler and send error message to frontend
        return res.status(400).send("Your password does not meet all requirements.");
    }
    // check if password has at least one uppercase and one lowercase letter
    const pUpCaseRegEx = /[A-Z]/;
    const pLowCaseRegEx = /[a-z]/;
    if (!pUpCaseRegEx.test(password) || !pLowCaseRegEx.test(password)){
        // send error message to terminal
        console.log("Password does not contain at least one uppercase and one lowercase letter.");
        // exit request handler and send error message to frontend
        return res.status(400).send("Your password does not meet all requirements.");
    }
    // check if password has at least one special character
    const pSpecialCharRegEx = /[^A-Za-z0-9\s]/;
    if (!pSpecialCharRegEx.test(password)){
        // send error message to terminal
        console.log("Password does not contain at least one special character.");
        // exit request handler and send error message to frontend
        return res.status(400).send("Your password does not meet all requirements.");
    }
    // check if password has at least one number
    const pNumRegEx = /\d/;
    if (!pNumRegEx.test(password)){
        // send error message to terminal
        console.log("Password does not contain at least one number.");
        // exit request handler and send error message to frontend
        return res.status(400).send("Your password does not meet all requirements.");
    }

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
        console.log("Error from Supabase when creating account: ", result.error.message);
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