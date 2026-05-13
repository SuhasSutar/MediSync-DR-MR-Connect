import Report from "../models/Report.js";
import { isMongoConnected } from "../config/db.js";
import { demoStore } from "../utils/demoStore.js";
import { listToClient } from "../utils/formatters.js";

export const getReports = async (req, res) => {
  if (!isMongoConnected()) {
    return res.json(demoStore.getReports());
  }

  const reports = await Report.find().sort({ generatedAt: -1 });
  return res.json(listToClient(reports));
};
