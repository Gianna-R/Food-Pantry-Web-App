// Express Server with Supabase Integration

// Load packages
    //Supabase package
const supabaseLibrary = require("@supabase/supabase-js");
    //Express package
const express = require("express");

// Create a Supabase client
    //create an object with methods for actions on the database
const supabase = supabaseLibrary.createClient(
    //read the Supabase URL from .env file and tells the client where to send requests
    process.env.SUPABASE_URL,
    //read the Supabase API key from .env file and identifies the apps access to Supabase
    process.env.SUPABASE_PUBLISHABLE_KEY
);

//create application using express
const app = express();
//set the port to listen on
const port = 3000;
// prepare express to read the general account data from the front end
app.use(express.json());

// add a route with async/await to wait to receive the general account data
app.post("/api/accounts", async (req, res) => {
    // declare variables to hold the data received from the front end
    let firstName = req.body.firstNameInput;
    let lastName = req.body.lastNameInput;
    let email = req.body.emailInput;
    let phoneNumber = req.body.phoneNumberInput;
    let preferredSelection = req.body.preferredSelection;
    const password = req.body.passwordInput;

    // display the received values (besides password) in the terminal
    console.log("General account data received:", firstName, lastName, email, phoneNumber, preferredSelection);

    // send the email and password to Supabase and wait for a response
    const result = await supabase.auth.signUp({
           email: email,
           password: password 
        })

    // check if there was an error when creating the account
    if (result.error) {
        //send error message to the terminal
        console.log("Error creating account", result.error.message);
        //send the error response to front end and stop the handler
        return res.status(400).send("Unable to create account.");
    }

    // send a response to front end if the account was created successfully
    res.send("Signup request accepted. Please check your email to confirm your account.");
})

// set up a route to handle GET requests to the root URL
    //req = incoming request object, res = send a response object
app.get("/", (req, res) => {
    //send hello world back to the browser
    res.send("Hello World!");
})

// listen for incoming requests on the specified port
app.listen(port, () => {
    console.log(`Application running on port ${port}`);
})