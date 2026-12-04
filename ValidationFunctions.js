// ready for test 1
// All of the functions that validate user input

// Validate first and last name inputs - returns validation results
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

// Validate preferred selection and phone number inputs - returns validation results
function validateContact(preferredSelection, phoneNumber){

    // set empty preference to ""
    if ( preferredSelection === null || preferredSelection === undefined){
        preferredSelection = "";
    }

    // check for a valid preferred selection value
    if (preferredSelection !== "" && preferredSelection !== "email" && preferredSelection !== "phone"){
        // stop and return error object with field label and message
        return {error: "Preferred contact selection must be either blank, 'email', or 'phone'."};  
    }

    // set empty phone number to ""
    if ( phoneNumber === null || phoneNumber === undefined){
        phoneNumber = "";
    }

    // check that phone number is a string
    if (typeof phoneNumber !== "string"){
        // stop and return error object with field label and message
        return {error: "Phone number must be a string."};
    }

    // trim whitespace
    phoneNumber = phoneNumber.trim();   

    // if preferred selection is phone and phone number is blank
    if (preferredSelection === "phone" && phoneNumber.length === 0){
        // stop and return error object with field label and message
        return {error: "Phone number is required if preferred contact selection is 'phone'."};
    }

    // if phone number is not blank, validate it
    if (phoneNumber !== ""){

        // check that phone number is only digits
        const phoneRegEx = /^\d+$/;
        if (!phoneRegEx.test(phoneNumber)){
        // stop and return error object with field label and message
        return {error: "Phone number must contain only digits."};
        }

        // check that phone number has exactly 10 digits
        if (phoneNumber.length !== 10){
        // stop and return error object with field label and message
        return {error: "Phone number must contain exactly 10 digits."};
        }
    }

    //return trimmed value if it passes all validation checks
    return {
        preferredSelection: preferredSelection,
        phoneNumber: phoneNumber
    };
}

//Validate request body - middleware (sends error or calls next())
function validateRequestBody(req, res, next){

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

    // if req body passes checks, continue
    next();

}

// Validate both password fields (besides if the second field matches the first, thats in index.js)
function validatePassword(value, fieldLabel){

    // check if password is a string
    if (typeof value !== "string"){
        // stop and send error 
        return {error: `${fieldLabel} must be a string.`};
    }
    // check if password is between 10 and 64 characters
    if (value.length < 10 || value.length > 64){
        //  stop and send error 
        return {error: `${fieldLabel} Password length is not between 10 and 64 characters.`};
    }
    // check if password has at least one uppercase and one lowercase letter
    const pUpCaseRegEx = /[A-Z]/;
    const pLowCaseRegEx = /[a-z]/;
    if (!pUpCaseRegEx.test(value) || !pLowCaseRegEx.test(value)){
        // stop and send error 
        return {error: `${fieldLabel} Password does not contain at least one uppercase and one lowercase letter.`};
    }
    // check if password has at least one special character
    const pSpecialCharRegEx = /[^A-Za-z0-9\s]/;
    if (!pSpecialCharRegEx.test(value)){
        // stop and send error 
        return {error: `${fieldLabel} Password does not contain at least one special character.`};
    }
    // check if password has at least one number
    const pNumRegEx = /\d/;
    if (!pNumRegEx.test(value)){
        // stop and send error
        return {error: `${fieldLabel} Password does not contain at least one number.`};
    }

    //return value if it passes all validation checks
    return {value: value};
}


// Export the functions from this file
module.exports = {
    validateName,
    validateContact,
    validateRequestBody,
    validatePassword
}