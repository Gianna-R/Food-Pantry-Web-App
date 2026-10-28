// Start a Express Server

// load express package
const express = require("express");
//create application using express
const app = express();
//set the port to listen on
const port = 3000;
// prepare express to read the general account data from the front end
app.use(express.json());

// add a route to receive the general account data
app.post("/api/accounts", (req, res) => {
    // declare variables to hold the data received from the front end
    let firstName = req.body.firstNameInput;
    let lastName = req.body.lastNameInput;
    let email = req.body.emailInput;
    let phoneNumber = req.body.phoneNumberInput;
    let preferredSelection = req.body.preferredSelection;
    // display the values received in the terminal
    console.log("General account data received:", firstName, lastName, email, phoneNumber, preferredSelection);
    // send a response back when the data is received successfully
    res.send("General account data received successfully");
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