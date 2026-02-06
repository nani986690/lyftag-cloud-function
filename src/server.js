require("./configs/firebase.config");

const { onRequest } = require("firebase-functions/v2/https");
const app = require("./app");

/**
 * Main API endpoint
 * Handles all HTTP requests through Express app
 */
exports.api = onRequest(
  {
    region: "asia-south1",
    secrets: ["RAZORPAY_KEY_ID", "RAZORPAY_KEY_SECRET"],
  },
  app,
);

/**
 * Scheduled function to expire user plans
 * Runs daily at midnight
 */
const { expirePlans } = require("./schedulers/planExpiry.scheduler");
exports.expirePlans = expirePlans;

/**
 * Referral payout function
 * Triggers when a new referral document is created
 */
const { secureReferralPayout } = require("./referral");
exports.secureReferralPayout = secureReferralPayout;
