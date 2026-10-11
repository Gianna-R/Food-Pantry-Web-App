
function validateParticipant(participant) {
    if (!participant || typeof participant !== "object") {
        return {
            success: false,
            message: "Participant information is required."
        };
    }

    const { firstName, lastName, email } = participant;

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

    if (
        typeof email !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
        return {
            success: false,
            message: "A valid email address is required."
        };
    }

    return {
        success: true,
        message: "Participant information is valid."
    };
}

module.exports = { validateParticipant };
