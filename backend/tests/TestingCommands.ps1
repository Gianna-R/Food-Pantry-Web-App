# base address of the local backend
$baseUrl = "http://localhost:3000"

# check that the backend responds
$response = Invoke-WebRequest -Uri "$baseUrl/" -Method Get -UseBasicParsing
# display the actual results for the testing record
Write-Output "Backend connection test"
Write-Output "Expected: status 200 and Hello World!"
Write-Output "Actual status: $($response.StatusCode)"
Write-Output "Actual body: $($response.Content)"

# test if it rejects two passwords that don't match
# test data for rejecting mismatched passwords
$signupBody = @{
    firstNameInput = "Test"
    lastNameInput = "User"
    emailInput = "signup-test@example.invalid"
    phoneNumberInput = ""
    preferredSelection = "email"
    passwordInput = "ExampleOnly1!"
    verifyPasswordInput = "ExampleOnly2!"
}
# convert the PowerShell hashtable into JSON for Express
$jsonBody = $signupBody | ConvertTo-Json

# send the request and capture its response
try {
    $response = Invoke-WebRequest `
        -Uri "$baseUrl/api/accounts" `
        -Method Post `
        -ContentType "application/json" `
        -Body $jsonBody `
        -UseBasicParsing `
        -ErrorAction Stop

    $actualStatus = [int]$response.StatusCode
    $actualBody = $response.Content
}
catch {
    # stop if there was no HTTP response
    if ($null -eq $_.Exception.Response) {
        throw
    }

    $actualStatus = [int]$_.Exception.Response.StatusCode
    $actualBody = $_.ErrorDetails.Message
}

# check both the status and the message
Write-Output "Mismatched passwords test"
Write-Output "Expected: 400 and Passwords do not match."
Write-Output "Actual status: $actualStatus"
Write-Output "Actual body: $actualBody"

if ($actualStatus -eq 400 -and $actualBody -eq "Passwords do not match.") {
    Write-Output "PASS"
}
else {
    Write-Output "FAIL"
}

# test if it rejects a missing password confirmation
# test data for missing password confirmation
$signupBody = @{
    firstNameInput = "Test"
    lastNameInput = "User"
    emailInput = "signup-test@example.invalid"
    phoneNumberInput = ""
    preferredSelection = "email"
    passwordInput = "ExampleOnly1!"
}
# convert the PowerShell hashtable into JSON for Express
$jsonBody = $signupBody | ConvertTo-Json
# send the request and capture its response
try {
    $response = Invoke-WebRequest -Uri "$baseUrl/api/accounts" -Method Post -ContentType "application/json" -Body $jsonBody -UseBasicParsing -ErrorAction Stop

    $actualStatus = [int]$response.StatusCode
    $actualBody = $response.Content
}
catch {
    # stop if there was no HTTP response
    if ($null -eq $_.Exception.Response) {
        throw
    }

    $actualStatus = [int]$_.Exception.Response.StatusCode
    $actualBody = $_.ErrorDetails.Message
}
# check both the status and the message
Write-Output "Missing password confirmation test"
Write-Output "Expected: 400 and Please enter valid passwords that match."
Write-Output "Actual status: $actualStatus"
Write-Output "Actual body: $actualBody"

if ($actualStatus -eq 400 -and $actualBody -eq "Please enter valid passwords that match.") {
    Write-Output "PASS"
}
else {
    Write-Output "FAIL"
}

# this is getting really tedious so i'm using a table and a loop for the rest
# test if signup rejects invalid passwords, invalid password confirmation, and missing or invalid emails
# test data for remaining password and email validation
$testCases = @(
    @{
        testName = "Invalid first password test"
        field = "passwordInput"
        value = "short"
        expectedBody = "Please enter a valid password."
    },
    @{
        testName = "Invalid password confirmation test"
        field = "verifyPasswordInput"
        value = "short"
        expectedBody = "Please enter valid passwords that match."
    },
    @{
        testName = "Missing email test"
        field = "emailInput"
        removeField = $true
        expectedBody = "Please enter a valid email address."
    },
    @{
        testName = "Null email test"
        field = "emailInput"
        value = $null
        expectedBody = "Please enter a valid email address."
    },
    @{
        testName = "Numeric email test"
        field = "emailInput"
        value = 123
        expectedBody = "Please enter a valid email address."
    },
    @{
        testName = "Empty email test"
        field = "emailInput"
        value = ""
        expectedBody = "Please enter a valid email address."
    },
    @{
        testName = "Spaces only email test"
        field = "emailInput"
        value = "   "
        expectedBody = "Please enter a valid email address."
    },
    @{
        testName = "Email over 100 characters test"
        field = "emailInput"
        value = ("a" * 89) + "@example.com"
        expectedBody = "Please enter a valid email address."
    },
    @{
        testName = "Email without an at sign test"
        field = "emailInput"
        value = "invalid-email"
        expectedBody = "Please enter a valid email address."
    },
    @{
        testName = "Email without a domain dot test"
        field = "emailInput"
        value = "test@example"
        expectedBody = "Please enter a valid email address."
    },
    @{
        testName = "Email with an internal space test"
        field = "emailInput"
        value = "test user@example.invalid"
        expectedBody = "Please enter a valid email address."
    },
    @{
        testName = "Email with multiple at signs test"
        field = "emailInput"
        value = "test@@example.invalid"
        expectedBody = "Please enter a valid email address."
    }
)

# create counters for the testing summary
$passedTests = 0
$failedTests = 0

# run each test case
foreach ($testCase in $testCases) {

    # create fresh signup data for each test
    $signupBody = @{
        firstNameInput = "Test"
        lastNameInput = "User"
        emailInput = "signup-test@example.invalid"
        phoneNumberInput = ""
        preferredSelection = "email"
        passwordInput = "ExampleOnly1!"
        verifyPasswordInput = "ExampleOnly1!"
    }

    # remove the field for a missing field test or replace its value
    if ($testCase.removeField -eq $true) {
        $signupBody.Remove($testCase.field)
    }
    else {
        $signupBody[$testCase.field] = $testCase.value
    }

    # convert the PowerShell hashtable into JSON for Express
    $jsonBody = $signupBody | ConvertTo-Json

    # clear the previous response values
    $actualStatus = $null
    $actualBody = $null

    # send the request and capture its response
    try {
        $response = Invoke-WebRequest -Uri "$baseUrl/api/accounts" -Method Post -ContentType "application/json" -Body $jsonBody -UseBasicParsing -ErrorAction Stop

        $actualStatus = [int]$response.StatusCode
        $actualBody = $response.Content
    }
    catch {
        # stop if there was no HTTP response
        if ($null -eq $_.Exception.Response) {
            throw
        }

        $actualStatus = [int]$_.Exception.Response.StatusCode
        $actualBody = $_.ErrorDetails.Message
    }

    # check both the status and the message
    Write-Output ""
    Write-Output $testCase.testName
    Write-Output "Expected: 400 and $($testCase.expectedBody)"
    Write-Output "Actual status: $actualStatus"
    Write-Output "Actual body: $actualBody"

    if ($actualStatus -eq 400 -and $actualBody -eq $testCase.expectedBody) {
        Write-Output "PASS"
        $passedTests++
    }
    else {
        Write-Output "FAIL"
        $failedTests++
    }
}

# display the results for this batch of tests
Write-Output ""
Write-Output "Signup validation batch results"
Write-Output "Total tests: $($testCases.Count)"
Write-Output "Passed: $passedTests"
Write-Output "Failed: $failedTests"