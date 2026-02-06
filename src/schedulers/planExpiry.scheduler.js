const { onSchedule } = require("firebase-functions/v2/scheduler");
const { db } = require("../configs/firebase.config");

/**
 * Scheduled function to expire user plans daily at midnight
 * Runs every day at 00:00
 */
exports.expirePlans = onSchedule(
  {
    schedule: "every day 00:00",
    region: "asia-south1",
  },
  async () => {
    const now = new Date();

    const snapshot = await db
      .collection("users")
      .where("planExpiry", "<=", now)
      .get();

    if (snapshot.empty) {
      console.log("No expired plans");
      return;
    }

    const batch = db.batch();

    snapshot.forEach((doc) => {
      batch.update(doc.ref, {
        activePlan: "none",
        planExpired: true,
      });
    });

    await batch.commit();
    console.log(`Expired ${snapshot.size} plans`);
  },
);
