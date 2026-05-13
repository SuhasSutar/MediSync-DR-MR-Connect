import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import api from "../services/api.js";
import { useAuth } from "./AuthContext.jsx";
import { useToast } from "./ToastContext.jsx";

const DataContext = createContext(null);

const initialState = {
  doctors: [],
  medicalRepresentatives: [],
  appointments: [],
  notifications: [],
  reports: [],
  users: [],
  stats: null
};

export const DataProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const { pushToast } = useToast();
  const [data, setData] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    if (!isAuthenticated) {
      setData(initialState);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const [
        doctors,
        appointments,
        notifications,
        stats,
        users,
        medicalRepresentatives,
        reports
      ] = await Promise.all([
        api.get("/doctors"),
        api.get("/appointments"),
        api.get("/notifications"),
        api.get("/dashboard/stats"),
        api.get("/admin/users"),
        api.get("/admin/medical-representatives"),
        api.get("/reports")
      ]);

      setData({
        doctors: doctors.data,
        appointments: appointments.data,
        notifications: notifications.data,
        stats: stats.data,
        users: users.data,
        medicalRepresentatives: medicalRepresentatives.data,
        reports: reports.data
      });
    } catch (requestError) {
      const message =
        requestError.response?.data?.message || "Unable to load dashboard data.";
      setError(message);
      pushToast(message, "danger", "Data error");
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, pushToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const createAppointment = async (payload) => {
    const { data: created } = await api.post("/appointments", payload);
    pushToast("Appointment request submitted.", "success", "Booking created");
    await loadData();
    return created;
  };

  const updateAppointment = async (id, payload) => {
    const { data: updated } = await api.put(`/appointments/${id}`, payload);
    pushToast("Appointment updated.", "success", "Schedule updated");
    await loadData();
    return updated;
  };

  const value = useMemo(
    () => ({
      ...data,
      loading,
      error,
      refresh: loadData,
      createAppointment,
      updateAppointment
    }),
    [data, loading, error, loadData, createAppointment, updateAppointment]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => useContext(DataContext);
