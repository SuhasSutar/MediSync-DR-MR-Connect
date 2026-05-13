import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js";
import MedicalRepresentative from "../models/MedicalRepresentative.js";
import Notification from "../models/Notification.js";
import { isMongoConnected } from "../config/db.js";
import { demoStore } from "../utils/demoStore.js";

const staticTrendData = [
  { month: "Jan", appointments: 44, approved: 35, rejected: 5 },
  { month: "Feb", appointments: 58, approved: 47, rejected: 6 },
  { month: "Mar", appointments: 63, approved: 52, rejected: 7 },
  { month: "Apr", appointments: 71, approved: 59, rejected: 8 },
  { month: "May", appointments: 86, approved: 72, rejected: 6 },
  { month: "Jun", appointments: 93, approved: 78, rejected: 5 }
];

export const getDashboardStats = async (req, res) => {
  if (!isMongoConnected()) {
    return res.json(demoStore.getStats());
  }

  const [
    totalMeetings,
    pendingApprovals,
    approvedMeetings,
    completedMeetings,
    rejectedMeetings,
    totalDoctors,
    totalMRs,
    notificationCount,
    doctors,
    mrs
  ] = await Promise.all([
    Appointment.countDocuments(),
    Appointment.countDocuments({ status: "pending" }),
    Appointment.countDocuments({ status: "approved" }),
    Appointment.countDocuments({ status: "completed" }),
    Appointment.countDocuments({ status: "rejected" }),
    Doctor.countDocuments(),
    MedicalRepresentative.countDocuments(),
    Notification.countDocuments({ read: false }),
    Doctor.find().sort({ totalMeetings: -1 }).limit(6),
    MedicalRepresentative.find().sort({ monthlyMeetings: -1 }).limit(6)
  ]);

  const approvalRate = totalMeetings
    ? Math.round(((approvedMeetings + completedMeetings) / totalMeetings) * 100)
    : 0;

  return res.json({
    totalMeetings,
    pendingApprovals,
    approvedMeetings,
    completedMeetings,
    rejectedMeetings,
    totalDoctors,
    totalMRs,
    notificationCount,
    approvalRate,
    trendData: staticTrendData,
    doctorPerformance: doctors.map((doctor) => ({
      name: doctor.name.replace("Dr. ", ""),
      meetings: doctor.totalMeetings,
      approvalRate: doctor.approvalRate
    })),
    mrStatistics: mrs.map((mr) => ({
      name: mr.name.split(" ")[0],
      meetings: mr.monthlyMeetings,
      successRate: mr.successRate
    }))
  });
};
