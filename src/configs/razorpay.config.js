const Razorpay = require("razorpay");

let razorpayInstance = null;

/**
 * Get or create Razorpay instance (singleton pattern)
 * @returns {Razorpay} Razorpay instance
 */
function getRazorpay() {
  if (!razorpayInstance) {
    razorpayInstance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
  }
  return razorpayInstance;
}

module.exports = { getRazorpay };
