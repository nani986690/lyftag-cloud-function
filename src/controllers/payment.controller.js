const paymentService = require("../services/payment.service");

/**
 * Create Razorpay order
 * POST /create-order
 */
async function createOrderController(req, res) {
  try {
    const { amount, userId } = req.body;

    if (!amount || !userId) {
      return res.status(400).json({ error: "Amount & userId required" });
    }

    const order = await paymentService.createOrder(amount, userId);
    return res.status(200).json(order);
  } catch (err) {
    console.error("Create order error:", err);
    return res.status(500).json({ error: err.message });
  }
}

/**
 * Verify Razorpay payment
 * POST /verify-payment
 */
async function verifyPaymentController(req, res) {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      amount,
      plan,
      userId,
    } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ error: "Missing payment fields" });
    }

    const result = await paymentService.verifyPayment({
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      amount,
      plan,
      userId,
    });

    return res.json(result);
  } catch (err) {
    console.error("Verify payment error:", err);

    if (err.message === "Invalid Signature") {
      return res.status(400).json({ success: false, message: err.message });
    }

    return res.status(500).json({ error: err.message });
  }
}

module.exports = {
  createOrderController,
  verifyPaymentController,
};
