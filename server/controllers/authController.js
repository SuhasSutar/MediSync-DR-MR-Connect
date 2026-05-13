import User from "../models/User.js";
import { isMongoConnected } from "../config/db.js";
import { DEMO_EMAIL, DEMO_PASSWORD } from "../seed/demoData.js";
import { demoStore } from "../utils/demoStore.js";
import { sanitizeUser } from "../utils/formatters.js";
import { signToken } from "../middleware/authMiddleware.js";

export const login = async (req, res) => {
  const { email, password } = req.body;
  const normalizedEmail = String(email || "").trim().toLowerCase();

  if (normalizedEmail !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  let user;

  if (isMongoConnected()) {
    user = await User.findOne({ email: DEMO_EMAIL });

    if (!user) {
      user = await User.create({
        name: "Suhas Sutar",
        email: DEMO_EMAIL,
        role: "admin",
        phone: "+91 98765 43210",
        department: "Platform Operations",
        location: "Mumbai, India",
        avatar: "https://api.dicebear.com/8.x/initials/svg?seed=Suhas%20Sutar",
        bio: "Admin owner for the MediSync DR-MR Connect demo workspace."
      });
    }
  } else {
    user = demoStore.getDemoUser();
  }

  const cleanUser = sanitizeUser(user);

  return res.json({
    token: signToken(cleanUser),
    user: cleanUser,
    expiresIn: "8h"
  });
};
