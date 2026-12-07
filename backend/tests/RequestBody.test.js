// Test the applications request body validation function that's in ValidationFunctions.js
// use this command to run this file while in the root folder> node --test backend/tests/RequestBody.test.js

// import Nodes tool for defining tests
const test = require("node:test");
// import tools to compare actual and expected results
const assert = require("node:assert/strict");
// import request body function from ValidationFunctions.js 
const { validateRequestBody } = require("../ValidationFunctions.js");

// Reject testing
// test if it rejects a missing request body
test("Rejects a missing request body", () => {
    
    // create request with missing body
    const req = { body: undefined };

    // create response variables so the status code and message can be checked
    const res = {
        statusCode: undefined,
        message: undefined,

        // this to chain together to mimic express
        status(code) {
            this.statusCode = code;
            return this;
        },
        send(message) {
            this.message = message;
            return this;
        }
    };

    // create variable so that next() can be checked
    let nextCalled = false;
    const next = () => {
        nextCalled = true;
    };

    // call function
    validateRequestBody(req, res, next);

    // compare the status code actual and expected results
    assert.strictEqual(res.statusCode, 400);

    // compare the message actual and expected results
    assert.strictEqual(res.message, "Unable to create account");

    // check that it stops 
    assert.strictEqual(nextCalled, false);

});

// test if it rejects a null request body (since js considers typeof null = object)
test("Rejects a null request body", () => {
    
    // create request with null body
    const req = { body: null };

    // create response variables so the status code and message can be checked
    const res = {
        statusCode: undefined,
        message: undefined,

        // this to chain together to mimic express
        status(code) {
            this.statusCode = code;
            return this;
        },
        send(message) {
            this.message = message;
            return this;
        }
    };

    // create variable so that next() can be checked
    let nextCalled = false;
    const next = () => {
        nextCalled = true;
    };

    // call function
    validateRequestBody(req, res, next);

    // compare the status code actual and expected results
    assert.strictEqual(res.statusCode, 400);

    // compare the message actual and expected results
    assert.strictEqual(res.message, "Unable to create account");

    // check that it stops 
    assert.strictEqual(nextCalled, false);

});

// test if it rejects a string request body 
test("Rejects a string request body", () => {
    
    // create request with string body
    const req = { body: "string" };

    // create response variables so the status code and message can be checked
    const res = {
        statusCode: undefined,
        message: undefined,

        // this to chain together to mimic express
        status(code) {
            this.statusCode = code;
            return this;
        },
        send(message) {
            this.message = message;
            return this;
        }
    };

    // create variable so that next() can be checked
    let nextCalled = false;
    const next = () => {
        nextCalled = true;
    };

    // call function
    validateRequestBody(req, res, next);

    // compare the status code actual and expected results
    assert.strictEqual(res.statusCode, 400);

    // compare the message actual and expected results
    assert.strictEqual(res.message, "Unable to create account");

    // check that it stops 
    assert.strictEqual(nextCalled, false);

});

// test if it rejects a number request body 
test("Rejects a number request body", () => {
    
    // create request with number body
    const req = { body: 123 };

    // create response variables so the status code and message can be checked
    const res = {
        statusCode: undefined,
        message: undefined,

        // this to chain together to mimic express
        status(code) {
            this.statusCode = code;
            return this;
        },
        send(message) {
            this.message = message;
            return this;
        }
    };

    // create variable so that next() can be checked
    let nextCalled = false;
    const next = () => {
        nextCalled = true;
    };

    // call function
    validateRequestBody(req, res, next);

    // compare the status code actual and expected results
    assert.strictEqual(res.statusCode, 400);

    // compare the message actual and expected results
    assert.strictEqual(res.message, "Unable to create account");

    // check that it stops 
    assert.strictEqual(nextCalled, false);

});

// test if it rejects a boolean request body 
test("Rejects a boolean request body", () => {
    
    // create request with boolean body
    const req = { body: false };

    // create response variables so the status code and message can be checked
    const res = {
        statusCode: undefined,
        message: undefined,

        // this to chain together to mimic express
        status(code) {
            this.statusCode = code;
            return this;
        },
        send(message) {
            this.message = message;
            return this;
        }
    };

    // create variable so that next() can be checked
    let nextCalled = false;
    const next = () => {
        nextCalled = true;
    };

    // call function
    validateRequestBody(req, res, next);

    // compare the status code actual and expected results
    assert.strictEqual(res.statusCode, 400);

    // compare the message actual and expected results
    assert.strictEqual(res.message, "Unable to create account");

    // check that it stops 
    assert.strictEqual(nextCalled, false);

});

// test if it rejects a array request body (since js considers typeof array = object)
test("Rejects a array request body", () => {
    
    // create request with array body
    const req = { body: [] };

    // create response variables so the status code and message can be checked
    const res = {
        statusCode: undefined,
        message: undefined,

        // this to chain together to mimic express
        status(code) {
            this.statusCode = code;
            return this;
        },
        send(message) {
            this.message = message;
            return this;
        }
    };

    // create variable so that next() can be checked
    let nextCalled = false;
    const next = () => {
        nextCalled = true;
    };

    // call function
    validateRequestBody(req, res, next);

    // compare the status code actual and expected results
    assert.strictEqual(res.statusCode, 400);

    // compare the message actual and expected results
    assert.strictEqual(res.message, "Unable to create account");

    // check that it stops 
    assert.strictEqual(nextCalled, false);

});

// Accept testing
// test if it accepts a empty object request body (to go next() for field validation where it wil be rejected)
test("Accepts a empty object request body", () => {
    
    // create request with an empty object request body
    const req = { body: {} };

    // create response variables so the status code and message can be checked
    const res = {
        statusCode: undefined,
        message: undefined,

        // this to chain together to mimic express
        status(code) {
            this.statusCode = code;
            return this;
        },
        send(message) {
            this.message = message;
            return this;
        }
    };

    // create variable so that next() can be checked
    let nextCalled = false;
    const next = () => {
        nextCalled = true;
    };

    // call function
    validateRequestBody(req, res, next);

    // compare the status code actual and expected results
    assert.strictEqual(res.statusCode, undefined);

    // compare the message actual and expected results
    assert.strictEqual(res.message, undefined);

    // check that it continues to field validation
    assert.strictEqual(nextCalled, true);

});


// test if it accepts a object request body with fields
test("Accepts a object request body with fields", () => {
    
    // create request with a object request body with a field
    const req = { body: {firstNameInput: "Gianna"} };

    // create response variables so the status code and message can be checked
    const res = {
        statusCode: undefined,
        message: undefined,

        // this to chain together to mimic express
        status(code) {
            this.statusCode = code;
            return this;
        },
        send(message) {
            this.message = message;
            return this;
        }
    };

    // create variable so that next() can be checked
    let nextCalled = false;
    const next = () => {
        nextCalled = true;
    };

    // call function
    validateRequestBody(req, res, next);

    // compare the status code actual and expected results
    assert.strictEqual(res.statusCode, undefined);

    // compare the message actual and expected results
    assert.strictEqual(res.message, undefined);

    // check that it continues to field validation 
    assert.strictEqual(nextCalled, true);

});