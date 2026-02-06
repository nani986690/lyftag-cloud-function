const joi = require("joi");

const createPaymentSchema = joi.object({
  amount: joi.number().required(),
  userId: joi.string().required(),
});

module.exports = { createPaymentSchema };
