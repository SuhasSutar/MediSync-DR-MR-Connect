import Notification from "../models/Notification.js";
import { isMongoConnected } from "../config/db.js";
import { demoStore } from "../utils/demoStore.js";
import { listToClient } from "../utils/formatters.js";

export const getNotifications = async (req, res) => {
  const role = req.query.role || req.user?.role || "admin";

  if (!isMongoConnected()) {
    return res.json(demoStore.getNotifications(role));
  }

  const filter =
    role === "admin"
      ? {}
      : {
          $or: [{ userRole: "all" }, { userRole: role }]
        };

  const notifications = await Notification.find(filter).sort({ createdAt: -1 }).limit(30);
  return res.json(listToClient(notifications));
};
