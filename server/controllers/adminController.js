import User from "../models/User.js";
import MedicalRepresentative from "../models/MedicalRepresentative.js";
import { isMongoConnected } from "../config/db.js";
import { demoStore } from "../utils/demoStore.js";
import { listToClient } from "../utils/formatters.js";

export const getUsers = async (req, res) => {
  if (!isMongoConnected()) {
    return res.json(demoStore.getUsers());
  }

  const users = await User.find().sort({ role: 1, name: 1 });
  return res.json(listToClient(users));
};

export const getMedicalRepresentatives = async (req, res) => {
  if (!isMongoConnected()) {
    return res.json(demoStore.getMedicalRepresentatives());
  }

  const representatives = await MedicalRepresentative.find().sort({ name: 1 });
  return res.json(listToClient(representatives));
};
