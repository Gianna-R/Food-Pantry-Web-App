
/**
 * IT 363 - ISU School Street Food Pantry Web Application
 * File: volunteerService.js
 *
 * Purpose:
 * Validates information submitted when an existing
 * general user requests volunteer eligibility.
 *
 * According to the system design, a general user
 * must acknowledge the volunteer waiver and confirm
 * that they are at least 18 years old.
 *
 * This service performs input validation only.
 * It does not authenticate users, save waiver
 * acceptances, or update account permissions.
 *
 * Those operations must be handled securely by
 * the Express backend and Supabase.
 */

/**
 * Validates a request to become a volunteer.
 *
 * @param {Object} volunteer - Volunteer application data.
 * @param {string} volunteer.userId
 *   Supabase account identifier of the general user.
 * @param {string} volunteer.printedName
 *   Name entered by the user when accepting the waiver.
 * @param {boolean} volunteer.waiverAccepted
 *   Whether the user acknowledged and accepted the waiver.
 * @param {boolean} volunteer.isAdult
 *   Whether the user confirmed they are at least 18.
 *
 * @returns {{success: boolean, message: string}}
 *   Validation result and explanatory message.
 */
function validateVolunteer(volunteer) {

    // STEP 1: Ensure that application data exists.
    if (
        !volunteer ||
        typeof volunteer !== "object" ||
        Array.isArray(volunteer)
    ) {
        return {
            success: false,
            message: "Volunteer application information is required."
        };
    }

    // STEP 2: Extract the submitted information.
    const {
        userId,
        printedName,
        waiverAccepted,
        isAdult
    } = volunteer;

    // STEP 3: Validate the Supabase account identifier.
    // Supabase Auth normally uses UUID-formatted IDs.
    const uuidPattern =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

    if (
        typeof userId !== "string" ||
        !uuidPattern.test(userId)
    ) {
        return {
            success: false,
            message: "A valid user account ID is required."
        };
    }

    // STEP 4: Require the name entered for the waiver.
    if (
        typeof printedName !== "string" ||
        printedName.trim() === ""
    ) {
        return {
            success: false,
            message: "Please enter your name for the volunteer waiver."
        };
    }

    // STEP 5: Require explicit waiver acceptance.
    // Only the boolean value true is accepted.
    if (waiverAccepted !== true) {
        return {
            success: false,
            message: "You must accept the volunteer waiver."
        };
    }

    // STEP 6: Require age eligibility confirmation.
    if (isAdult !== true) {
        return {
            success: false,
            message: "You must confirm that you are at least 18 years old."
        };
    }

    // STEP 7: Return success when validation passes.
    // This does not mean volunteer permissions have
    // already been granted in the database.
    return {
        success: true,
        message: "Volunteer application information is valid."
    };
}

// Export the function for use by Express routes.
module.exports = { validateVolunteer };
