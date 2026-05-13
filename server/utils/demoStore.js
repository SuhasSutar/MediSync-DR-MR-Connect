import { buildDemoData, DEMO_EMAIL } from "../seed/demoData.js";

const state = buildDemoData();

const makeId = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;

const getTrendData = () => [
  { month: "Jan", appointments: 44, approved: 35, rejected: 5 },
  { month: "Feb", appointments: 58, approved: 47, rejected: 6 },
  { month: "Mar", appointments: 63, approved: 52, rejected: 7 },
  { month: "Apr", appointments: 71, approved: 59, rejected: 8 },
  { month: "May", appointments: 86, approved: 72, rejected: 6 },
  { month: "Jun", appointments: 93, approved: 78, rejected: 5 }
];

const getPerformanceData = () =>
  state.doctors.map((doctor) => ({
    name: doctor.name.replace("Dr. ", ""),
    meetings: doctor.totalMeetings,
    approvalRate: doctor.approvalRate
  }));

const getMrData = () =>
  state.medicalRepresentatives.map((mr) => ({
    name: mr.name.split(" ")[0],
    meetings: mr.monthlyMeetings,
    successRate: mr.successRate
  }));

export const demoStore = {
  getDemoUser() {
    return state.users.find((user) => user.email === DEMO_EMAIL);
  },

  getUsers() {
    return state.users;
  },

  getDoctors() {
    return state.doctors;
  },

  getMedicalRepresentatives() {
    return state.medicalRepresentatives;
  },

  getAppointments() {
    return [...state.appointments].sort((a, b) => `${a.date} ${a.slot}`.localeCompare(`${b.date} ${b.slot}`));
  },

  createAppointment(payload, user) {
    const doctor = state.doctors.find((item) => item.id === payload.doctorId);
    const mr =
      state.medicalRepresentatives.find((item) => item.id === payload.medicalRepresentativeId) ||
      state.medicalRepresentatives[0];

    if (!doctor) {
      const error = new Error("Doctor not found");
      error.statusCode = 404;
      throw error;
    }

    const appointment = {
      id: makeId("apt"),
      doctor: doctor.id,
      medicalRepresentative: mr.id,
      doctorName: doctor.name,
      mrName: mr.name,
      title: payload.title || `${mr.company} visit with ${doctor.name}`,
      date: payload.date,
      slot: payload.slot,
      purpose: payload.purpose,
      productNotes: payload.productNotes,
      status: "pending",
      channel: payload.channel || "In-person",
      location: payload.location || doctor.hospital,
      priority: payload.priority || "Normal",
      createdBy: user?.id || "demo",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    state.appointments.unshift(appointment);
    state.notifications.unshift({
      id: makeId("ntf"),
      title: "New appointment request",
      message: `${mr.name} requested ${appointment.slot} with ${doctor.name} on ${appointment.date}.`,
      type: "warning",
      userRole: "doctor",
      read: false,
      appointmentId: appointment.id,
      createdAt: new Date().toISOString()
    });

    return appointment;
  },

  updateAppointment(id, payload) {
    const appointment = state.appointments.find((item) => item.id === id);

    if (!appointment) {
      const error = new Error("Appointment not found");
      error.statusCode = 404;
      throw error;
    }

    Object.assign(appointment, payload, { updatedAt: new Date().toISOString() });

    if (payload.status) {
      state.notifications.unshift({
        id: makeId("ntf"),
        title: `Appointment ${payload.status}`,
        message: `${appointment.title} is now ${payload.status}.`,
        type: payload.status === "approved" ? "success" : payload.status === "rejected" ? "danger" : "info",
        userRole: "mr",
        read: false,
        appointmentId: appointment.id,
        createdAt: new Date().toISOString()
      });
    }

    return appointment;
  },

  getNotifications(role = "admin") {
    return state.notifications.filter(
      (item) => item.userRole === "all" || item.userRole === role || role === "admin"
    );
  },

  getReports() {
    return state.reports;
  },

  getStats() {
    const appointments = state.appointments;
    const pending = appointments.filter((item) => item.status === "pending").length;
    const approved = appointments.filter((item) => item.status === "approved").length;
    const completed = appointments.filter((item) => item.status === "completed").length;
    const rejected = appointments.filter((item) => item.status === "rejected").length;

    return {
      totalMeetings: appointments.length,
      pendingApprovals: pending,
      approvedMeetings: approved,
      completedMeetings: completed,
      rejectedMeetings: rejected,
      totalDoctors: state.doctors.length,
      totalMRs: state.medicalRepresentatives.length,
      notificationCount: state.notifications.filter((item) => !item.read).length,
      approvalRate: appointments.length ? Math.round(((approved + completed) / appointments.length) * 100) : 0,
      trendData: getTrendData(),
      doctorPerformance: getPerformanceData(),
      mrStatistics: getMrData()
    };
  }
};
