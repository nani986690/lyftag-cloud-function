const { getRazorpay } = require("../configs/razorpay.config");
const { db, FieldValue } = require("../configs/firebase.config");
const crypto = require("crypto");

async function createOrder(amount, userId) {
  const options = {
    amount: amount * 100,
    currency: "INR",
    receipt: "receipt_" + Date.now(),
  };

  const order = await getRazorpay().orders.create(options);

  // Save order with userId to transactions collection
  await db.collection("transactions").add({
    userId,
    orderId: order.id,
    amount,
    status: "created",
    createdAt: FieldValue.serverTimestamp(),
  });

  return order;
}

async function verifyPayment(paymentData) {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    amount,
    plan,
    userId,
  } = paymentData;


  const body = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body.toString())
    .digest("hex");

  if (expectedSignature !== razorpay_signature) {
    throw new Error("Invalid Signature");
  }

  await db.collection("payments").add({
    userId,
    plan,
    amount,
    orderId: razorpay_order_id,
    paymentId: razorpay_payment_id,
    status: "success",
    createdAt: FieldValue.serverTimestamp(),
  });

  // Activate user plan
  await activateUserPlan(userId, plan);

  return { success: true };
}

async function activateUserPlan(userId, plan) {
  let expiryDate = new Date();

  if (plan === "Monthly") {
    expiryDate.setDate(expiryDate.getDate() + 30);
  } else if (plan === "Yearly") {
    expiryDate.setDate(expiryDate.getDate() + 365);
  }

  await db.collection("users").doc(userId).set(
    {
      activePlan: plan,
      planActivatedAt: FieldValue.serverTimestamp(),
      planExpiry: expiryDate,
    },
    { merge: true },
  );
}

module.exports = {
  createOrder,
  verifyPayment,
  activateUserPlan,
};
