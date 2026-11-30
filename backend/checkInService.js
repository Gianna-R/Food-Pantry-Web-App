
/**
 * IT 363 - ISU School Street Food Pantry Web Application
 * File: checkInService.js
 *
 * Purpose:
 * Validates volunteer check-in information before it is
 * processed by the application's backend.
 *
 * This service checks:
 * 1. Whether check-in information was provided.
 * 2. Whether a valid volunteer ID was provided.
 * 3. Whether the check-in date uses YYYY-MM-DD format.
 * 4. Whether the check-in date is a real calendar date.
 *
 * Important:
 * This file performs input validation only.
 * It does not authenticate volunteers, confirm shift
 * reservations, record attendance, or update Supabase.
 *
 * Database operations should be handled separately
 * by the appropriate backend route or service.
 */

/**
 * Validates volunteer check-in information.
 *
 * @param {Object} checkIn - Volunteer check-in information.
 * @param {string|number} checkIn.volunteerId
 *   Unique identifier of the volunteer.
 * @param {string} checkIn.checkInDate
 *   Date of check-in in YYYY-MM-DD format.
 *
 * @returns {{success: boolean, message: string}}
 *   Returns success=true when the input is valid.
 *   Otherwise, returns success=false with an error message.
 */
function validateCheckIn(checkIn) {

    // STEP 1: Verify that a check-in object was provided.
    // Reject null, arrays, and other invalid input types.
    if (
        !checkIn ||
        typeof checkIn !== "object" ||
        Array.isArray(checkIn)
    ) {
        return {
            success: false,
            message: "Volunteer check-in information is required."
        };
    }

    // STEP 2: Extract the volunteer ID and check-in date.
    const { volunteerId, checkInDate } = checkIn;

    // STEP 3: Validate the volunteer ID.
    // IDs may be strings or numbers in this validation layer.
    // Empty strings, whitespace, and invalid numbers are rejected.
    if (
        (typeof volunteerId !== "string" &&
         typeof volunteerId !== "number") ||
        String(volunteerId).trim() === "" ||
        (typeof volunteerId === "number" &&
         !Number.isFinite(volunteerId))
    ) {
        return {
            success: false,
            message: "A valid volunteer ID is required."
        };
    }

    // STEP 4: Verify that the date is a string
    // using the required YYYY-MM-DD format.
    if (
        typeof checkInDate !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(checkInDate)
    ) {
        return {
            success: false,
            message: "Check-in date must use YYYY-MM-DD format."
        };
    }

    // STEP 5: Confirm that the date exists.
    // For example, February 30 must be rejected.
    const parsedDate = new Date(checkInDate);

    if (
        !Number.isFinite(parsedDate.getTime()) ||
        parsedDate.toISOString().slice(0, 10) !== checkInDate
    ) {
        return {
            success: false,
            message: "A valid calendar date is required."
        };
    }

    // STEP 6: Return success after all checks pass.
    return {
        success: true,
        message: "Volunteer check-in information is valid."
    };
}

// Export the validation function for use in Express
// routes and other backend service files.
module.exports = { validateCheckIn };
