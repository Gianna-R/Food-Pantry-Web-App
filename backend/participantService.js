
/**
 * IT 363 - ISU School Street Pantry Web Application
 * File: participantService.js
 *
 * Purpose:
 * Validates participant registration information
 * before it is processed by the backend.
 *
 * This function does not save participant information
 * to the database.
 */

/**
 * Validates participant first name, last name, and email.
 *
 * @param {Object} participant - Participant information
 * @param {string} participant.firstName - First name
 * @param {string} participant.lastName - Last name
 * @param {string} participant.email - Email address
 * @returns {Object} Validation status and message
 */
function validateParticipant(participant) {

    // Make sure participant information was provided.
    if (!participant || typeof participant !== "object") {
        return {
            success: false,
            message: "Participant information is required."
        };
    }

    // Get the required registration fields.
    const { firstName, lastName, email } = participant;

    // Check that both names are valid, non-empty strings.
    if (
        typeof firstName !== "string" ||
        !firstName.trim() ||
        typeof lastName !== "string" ||
        !lastName.trim()
    ) {
        return {
            success: false,
            message: "First name and last name are required."
        };
    }

    // Check that the email follows a basic email format.
    if (
        typeof email !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
        return {
            success: false,
            message: "A valid email address is required."
        };
    }

    // All required fields passed validation.
    return {
        success: true,
        message: "Participant information is valid."
    };
}

// Export the function for use in other backend files.
module.exports = { validateParticipant };
