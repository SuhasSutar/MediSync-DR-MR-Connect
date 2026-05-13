export const toClient = (record) => {
  if (!record) return record;
  const value = typeof record.toObject === "function" ? record.toObject() : record;
  const id = value._id?.toString?.() || value.id;
  const { _id, __v, ...rest } = value;
  return { id, ...rest };
};

export const listToClient = (records) => records.map(toClient);

export const sanitizeUser = (user) => {
  const clean = toClient(user);
  if (!clean) return clean;
  delete clean.password;
  return clean;
};
