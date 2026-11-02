
/**
 * IT 363 - ISU School Street Pantry Web Application
 * File: checkInService.js
 *
 * Purpose:
 * Validates participant check-in information before
 * it is processed by the backend.
 *
 * This function does not save data to the database.
 */

/**
 * Validates the participant ID and check-in date.
 *
 * @param {Object} checkIn - Participant check-in data
 * @param {string|number} checkIn.participantId
 * @param {string} checkIn.checkInDate - YYYY-MM-DD
 * @returns {Object} Validation result and message
 */
function validateCheckIn(checkIn) {

    // Make sure check-in information was provided.
    if (!checkIn || typeof checkIn !== "object") {
        return {
            success: false,
            message: "Check-in information is required."
        };
    }

    // Get the participant ID and check-in date.
    const { participantId, checkInDate } = checkIn;

    // Verify that the participant ID is not empty.
    if (
        (typeof participantId !== "string" &&
         typeof participantId !== "number") ||
        String(participantId).trim() === ""
    ) {
        return {
            success: false,
            message: "A valid participant ID is required."
        };
    }

    // Verify that the date follows YYYY-MM-DD
    // and represents a real calendar date.
    if (
        typeof checkInDate !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(checkInDate) ||
        !Number.isFinite(Date.parse(checkInDate)) ||
        new Date(checkInDate).toISOString().slice(0, 10) !== checkInDate
    ) {
        return {
            success: false,
            message: "A valid check-in date (YYYY-MM-DD) is required."
        };
    }

    // Return success when all validation checks pass.
    return {
        success: true,
        message: "Check-in information is valid."
    };
}

// Export the function for use in other backend files.
module.exports = { validateCheckIn };
