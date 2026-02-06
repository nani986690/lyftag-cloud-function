const router = require("express").Router();
const paymentController = require("../controllers/payment.controller");

router.post("/create-order", paymentController.createOrderController);

router.post("/verify-payment", paymentController.verifyPaymentController);

module.exports = router;
