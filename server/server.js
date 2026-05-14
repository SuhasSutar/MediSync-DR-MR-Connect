import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import { seedDatabase } from "./seed/seedDatabase.js";
import app from "./app.js";

dotenv.config();

const startServer = async () => {
  const connected = await connectDB();

  if (connected) {
    await seedDatabase();
  }

  const port = process.env.PORT || 5000;
  app.listen(port, () => {
    console.log(`MediSync API running on port ${port}`);
  });
};

startServer();
