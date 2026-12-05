// Test the applications field validation functions that are in ValidationFunctions.js
// use command to run only this test file: node --test tests/Validation.test.js

// import Nodes tool for defining tests
const test = require("node:test");
// import tools to compare actual and expected results
const assert = require("node:assert/strict");

// import validation functions from ValidationFunctions.js that we want to test
const {
    validateName,
    validatePassword,
    validateContact
} = require("../ValidationFunctions.js");

// Testing for validateName function
// test if it accepts a valid first name
test("Accepts a valid first name", () => {

    // call function with test input
    const result = validateName("Gianna", "First Name");

    // define object we expect it to return
    const expectedResult = { value: "Gianna" };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it trims surrounding spaces
test("Trim surrounding spaces", () => {

    // call function with test input
    const result = validateName(" Smith ", "Last Name");

    // define object we expect it to return
    const expectedResult = { value: "Smith" };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it accepts one letter
test("Accepts one letter", () => {

    // call function with test input
    const result = validateName("A", "First Name");

    // define object we expect it to return
    const expectedResult = { value: "A" };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it accepts 25 letters
test("Accepts 25 letters", () => {

    // call function with test input
    const result = validateName("A".repeat(25), "First Name");

    // define object we expect it to return
    const expectedResult = { value: "A".repeat(25) };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it rejects 26 letters
test("Rejects 26 letters", () => {

    // call function with test input
    const result = validateName("A".repeat(26), "First Name");

    // define object we expect it to return
    const expectedResult = { error: "First Name must be between 1 and 25 characters." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it rejects an empty name
test("Rejects an empty name", () => {

    // call function with test input
    const result = validateName("", "First Name");

    // define object we expect it to return
    const expectedResult = { error: "First Name must be between 1 and 25 characters." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it rejects only spaces
test("Rejects only spaces", () => {

    // call function with test input
    const result = validateName(" ", "First Name");

    // define object we expect it to return
    const expectedResult = { error: "First Name must be between 1 and 25 characters." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it rejects a missing name
test("Rejects a missing name", () => {

    // call function with test input
    const result = validateName( undefined, "First Name");

    // define object we expect it to return
    const expectedResult = { error: "First Name must be a string." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it rejects a null name
test("Rejects a null name", () => {

    // call function with test input
    const result = validateName( null, "First Name");

    // define object we expect it to return
    const expectedResult = { error: "First Name must be a string." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it rejects a numeric value
test("Rejects a numeric value", () => {

    // call function with test input
    const result = validateName( 123, "First Name");

    // define object we expect it to return
    const expectedResult = { error: "First Name must be a string." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it rejects a digit in a name
test("Rejects a digit in a name", () => {

    // call function with test input
    const result = validateName( "Gianna1", "First Name");

    // define object we expect it to return
    const expectedResult = { error: "First Name must contain only uppercase or lowercase letters." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it rejects spaces in a name
// (change next semester)
test("Rejects spaces in a name", () => {

    // call function with test input
    const result = validateName( "Gianna Grace", "First Name");

    // define object we expect it to return
    const expectedResult = { error: "First Name must contain only uppercase or lowercase letters." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it rejects punctuation in a name
// (change next semester)
test("Rejects punctuation in a name", () => {

    // call function with test input
    const result = validateName( "O'Gianna", "Last Name");

    // define object we expect it to return
    const expectedResult = { error: "Last Name must contain only uppercase or lowercase letters." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it rejects accented letters in a name
// (change next semester)
test("Rejects accented letters in a name", () => {

    // call function with test input
    const result = validateName( "Giannaé", "Last Name");

    // define object we expect it to return
    const expectedResult = { error: "Last Name must contain only uppercase or lowercase letters." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// Testing for validatePassword function
// test if it accepts a valid password
test("Accepts a valid password", () => {

    // call function with test input
    const result = validatePassword( "Kirby12345!", "Password");

    // define object we expect it to return
    const expectedResult = { value: "Kirby12345!" };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it accepts exactly 10 characters
test("Accepts a password with exactly 10 characters", () => {

    // call function with test input
    const result = validatePassword( "Abcdefgh1!", "Password");

    // define object we expect it to return
    const expectedResult = { value: "Abcdefgh1!" };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it accepts exactly 64 characters
test("Accepts a password with exactly 64 characters", () => {

    // call function with test input
    const result = validatePassword( "Ab1!" + "b".repeat(60), "Password");

    // define object we expect it to return
    const expectedResult = { value: "Ab1!" + "b".repeat(60) };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it rejects 9 characters
test("Rejects a password with 9 characters", () => {

    // call function with test input
    const result = validatePassword( "Abcdefg1!", "Password");

    // define object we expect it to return
    const expectedResult = { error: "Password length is not between 10 and 64 characters." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it rejects 65 characters
test("Rejects a password with 65 characters", () => {

    // call function with test input
    const result = validatePassword( "Ab1!" + "b".repeat(61), "Password");

    // define object we expect it to return
    const expectedResult = { error: "Password length is not between 10 and 64 characters." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it rejects an empty password
test("Rejects an empty password", () => {

    // call function with test input
    const result = validatePassword( "", "Password");

    // define object we expect it to return
    const expectedResult = { error: "Password length is not between 10 and 64 characters." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it rejects a missing password
test("Rejects a missing password", () => {

    // call function with test input
    const result = validatePassword( undefined, "Password");

    // define object we expect it to return
    const expectedResult = { error: "Password must be a string." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it rejects a null
test("Rejects a null password", () => {

    // call function with test input
    const result = validatePassword( null, "Password");

    // define object we expect it to return
    const expectedResult = { error: "Password must be a string." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it rejects a number
test("Rejects a number password", () => {

    // call function with test input
    const result = validatePassword( 1234567890, "Password");

    // define object we expect it to return
    const expectedResult = { error: "Password must be a string." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it rejects a password without a uppercase letter
test("Rejects a password without a uppercase letter", () => {

    // call function with test input
    const result = validatePassword( "gianna1234!", "Password");

    // define object we expect it to return
    const expectedResult = { error: "Password does not contain at least one uppercase and one lowercase letter." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it rejects a password without a lowercase letter
test("Rejects a password without a lowercase letter", () => {

    // call function with test input
    const result = validatePassword( "GIANNA1234!", "Password");

    // define object we expect it to return
    const expectedResult = { error: "Password does not contain at least one uppercase and one lowercase letter." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it rejects a password without a number
test("Rejects a password without a number", () => {

    // call function with test input
    const result = validatePassword( "GiannaRand!", "Password");

    // define object we expect it to return
    const expectedResult = { error: "Password does not contain at least one number." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it rejects a password without a special character
test("Rejects a password without a special character", () => {

    // call function with test input
    const result = validatePassword( "GiannaR1234", "Password");

    // define object we expect it to return
    const expectedResult = { error: "Password does not contain at least one special character." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it doesn't consider a space as a special character
test("Doesn't consider a space a special character in a password", () => {

    // call function with test input
    const result = validatePassword( "GiannaR123 ", "Password");

    // define object we expect it to return
    const expectedResult = { error: "Password does not contain at least one special character." };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});

// test if it preserves surrounding space in a valid password
test("Preserves surround spaces in a valid password", () => {

    // call function with test input
    const result = validatePassword( " Gianna123! ", "Password");

    // define object we expect it to return
    const expectedResult = { value: " Gianna123! " };

    // compare actual and expected results
    assert.deepStrictEqual(result, expectedResult);
});