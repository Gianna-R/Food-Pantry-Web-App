
/**
 * IT 363 - ISU School Street Food Pantry Web Application
 * File: volunteerRoutes.js
 *
 * Purpose:
 * Defines Express API routes for validating volunteer
 * eligibility requests and volunteer check-in data.
 *
 * These routes currently validate information only.
 * They do not save records or grant permissions.
 *
 * Future integration:
 * Supabase authentication, waiver acceptance records,
 * shift registration checks, and check-in persistence.
 */

const express = require("express");

const {
    validateVolunteer
} = require("./volunteerService");

const {
    validateCheckIn
} = require("./checkInService");

// Create a separate Express router.
// This allows the main application to import the routes
// without duplicating the server configuration.
const router = express.Router();

/**
 * POST /api/volunteers/validate
 *
 * Validates the information required to become
 * eligible for volunteer activities.
 *
 * Expected request body:
 * {
 *   userId: "550e8400-e29b-41d4-a716-446655440000",
 *   printedName: "Test Volunteer",
 *   waiverAccepted: true,
 *   isAdult: true
 * }
 *
 * A successful response means the input passed
 * validation. It does not create a volunteer account.
 */
router.post("/volunteers/validate", (req, res) => {

    // Call the volunteer validation service.
    const result = validateVolunteer(req.body);

    // Return HTTP 400 if validation fails.
    if (!result.success) {
        return res.status(400).json(result);
    }

    // Return HTTP 200 if the input is valid.
    return res.status(200).json(result);
});

/**
 * POST /api/checkins/validate
 *
 * Validates volunteer check-in information.
 *
 * Expected request body:
 * {
 *   volunteerId: "550e8400-e29b-41d4-a716-446655440000",
 *   checkInDate: "2026-11-22"
 * }
 *
 * This endpoint does not record attendance.
 */
router.post("/checkins/validate", (req, res) => {

    // Call the check-in validation service.
    const result = validateCheckIn(req.body);

    // Return HTTP 400 if validation fails.
    if (!result.success) {
        return res.status(400).json(result);
    }

    // Return HTTP 200 if the input is valid.
    return res.status(200).json(result);
});

// Export the router so Gianna's Express server
// can mount it under the /api URL prefix.
module.exports = router;
