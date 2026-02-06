// Load environment variables from .env file (for local development)
require("dotenv").config();

const { initializeApp } = require("firebase-admin/app");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");

// Initialize Firebase Admin SDK
initializeApp();

// Get Firestore instance
const db = getFirestore();

module.exports = {
  db,
  FieldValue,
};
