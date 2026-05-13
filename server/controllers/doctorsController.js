import Doctor from "../models/Doctor.js";
import { isMongoConnected } from "../config/db.js";
import { demoStore } from "../utils/demoStore.js";
import { listToClient } from "../utils/formatters.js";

export const getDoctors = async (req, res) => {
  if (!isMongoConnected()) {
    return res.json(demoStore.getDoctors());
  }

  const doctors = await Doctor.find().sort({ name: 1 });
  return res.json(listToClient(doctors));
};
