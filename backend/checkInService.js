
function validateCheckIn(checkIn) {
    if (!checkIn || typeof checkIn !== "object") {
        return {
            success: false,
            message: "Check-in information is required."
        };
    }

    const { participantId, checkInDate } = checkIn;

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

    return {
        success: true,
        message: "Check-in information is valid."
    };
}

module.exports = { validateCheckIn };
