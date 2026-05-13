import { useMemo } from "react";

export const useFilteredAppointments = (appointments = [], status = "all", query = "") =>
  useMemo(() => {
    return appointments.filter((appointment) => {
      const matchesStatus = status === "all" || appointment.status === status;
      const matchesQuery = [
        appointment.title,
        appointment.doctorName,
        appointment.mrName,
        appointment.location
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase());
      return matchesStatus && matchesQuery;
    });
  }, [appointments, status, query]);
