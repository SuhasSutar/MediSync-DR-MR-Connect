import app from "../server/app.js";
import { connectDB } from "../server/config/db.js";
import { seedDatabase } from "../server/seed/seedDatabase.js";

let bootPromise;

const boot = async () => {
  if (!bootPromise) {
    bootPromise = (async () => {
      const connected = await connectDB();

      if (connected) {
        await seedDatabase();
      }
    })();
  }

  return bootPromise;
};

export default async function handler(req, res) {
  await boot();
  return app(req, res);
}
