const addDays = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
};

export const DEMO_EMAIL = "suhas.sutar@hotmail.com";
export const DEMO_PASSWORD = "123456";

export const buildDemoData = () => {
  const users = [
    {
      id: "usr-admin",
      name: "Suhas Sutar",
      email: DEMO_EMAIL,
      role: "admin",
      phone: "+91 98765 43210",
      department: "Platform Operations",
      location: "Mumbai, India",
      avatar: "https://api.dicebear.com/8.x/initials/svg?seed=Suhas%20Sutar",
      bio: "Admin owner for the MediSync DR-MR Connect demo workspace."
    },
    {
      id: "usr-doctor",
      name: "Dr. Anika Rao",
      email: "anika.rao@citycare.example",
      role: "doctor",
      department: "Cardiology",
      location: "Pune, India"
    },
    {
      id: "usr-mr",
      name: "Rohan Mehta",
      email: "rohan.mehta@novacure.example",
      role: "mr",
      department: "Field Sales",
      location: "Mumbai, India"
    }
  ];

  const doctors = [
    {
      id: "doc-1",
      name: "Dr. Anika Rao",
      specialty: "Cardiology",
      hospital: "CityCare Heart Institute",
      city: "Pune",
      email: "anika.rao@citycare.example",
      phone: "+91 90000 10001",
      rating: 4.9,
      totalMeetings: 42,
      approvalRate: 88,
      availableSlots: ["09:30 AM", "11:00 AM", "03:30 PM"],
      workingDays: ["Mon", "Tue", "Thu", "Fri"],
      avatar: "https://api.dicebear.com/8.x/initials/svg?seed=Anika%20Rao",
      notes: "Prefers concise product updates with recent clinical data."
    },
    {
      id: "doc-2",
      name: "Dr. Kabir Shah",
      specialty: "Endocrinology",
      hospital: "Apex Multispeciality Hospital",
      city: "Mumbai",
      email: "kabir.shah@apex.example",
      phone: "+91 90000 10002",
      rating: 4.8,
      totalMeetings: 36,
      approvalRate: 81,
      availableSlots: ["10:00 AM", "01:30 PM", "05:00 PM"],
      workingDays: ["Mon", "Wed", "Fri"],
      avatar: "https://api.dicebear.com/8.x/initials/svg?seed=Kabir%20Shah",
      notes: "Open for diabetes device education on Wednesdays."
    },
    {
      id: "doc-3",
      name: "Dr. Meera Kulkarni",
      specialty: "Neurology",
      hospital: "NeuroWell Clinic",
      city: "Nashik",
      email: "meera.kulkarni@neurowell.example",
      phone: "+91 90000 10003",
      rating: 4.7,
      totalMeetings: 28,
      approvalRate: 76,
      availableSlots: ["08:45 AM", "12:00 PM", "04:15 PM"],
      workingDays: ["Tue", "Thu", "Sat"],
      avatar: "https://api.dicebear.com/8.x/initials/svg?seed=Meera%20Kulkarni",
      notes: "Requests product notes 24 hours before meetings."
    },
    {
      id: "doc-4",
      name: "Dr. Farhan Ansari",
      specialty: "Pulmonology",
      hospital: "BreathPlus Care Center",
      city: "Thane",
      email: "farhan.ansari@breathplus.example",
      phone: "+91 90000 10004",
      rating: 4.6,
      totalMeetings: 31,
      approvalRate: 84,
      availableSlots: ["09:00 AM", "02:00 PM", "06:00 PM"],
      workingDays: ["Mon", "Tue", "Wed", "Fri"],
      avatar: "https://api.dicebear.com/8.x/initials/svg?seed=Farhan%20Ansari",
      notes: "Best fit for video calls during late afternoon slots."
    }
  ];

  const medicalRepresentatives = [
    {
      id: "mr-1",
      name: "Rohan Mehta",
      company: "NovaCure Pharma",
      territory: "Mumbai Central",
      email: "rohan.mehta@novacure.example",
      phone: "+91 91000 20001",
      products: ["CardioRelief XR", "GlucoBalance"],
      monthlyMeetings: 24,
      successRate: 82,
      avatar: "https://api.dicebear.com/8.x/initials/svg?seed=Rohan%20Mehta"
    },
    {
      id: "mr-2",
      name: "Priya Nair",
      company: "Healix Biotech",
      territory: "Pune East",
      email: "priya.nair@healix.example",
      phone: "+91 91000 20002",
      products: ["NeuroCalm", "PulmoEase"],
      monthlyMeetings: 19,
      successRate: 76,
      avatar: "https://api.dicebear.com/8.x/initials/svg?seed=Priya%20Nair"
    },
    {
      id: "mr-3",
      name: "Aarav Joshi",
      company: "MedicaWorks",
      territory: "Nashik",
      email: "aarav.joshi@medicaworks.example",
      phone: "+91 91000 20003",
      products: ["GlucoTrack Pen", "CardioRelief XR"],
      monthlyMeetings: 16,
      successRate: 71,
      avatar: "https://api.dicebear.com/8.x/initials/svg?seed=Aarav%20Joshi"
    },
    {
      id: "mr-4",
      name: "Sara D'Souza",
      company: "WellSpring Therapeutics",
      territory: "Thane",
      email: "sara.dsouza@wellspring.example",
      phone: "+91 91000 20004",
      products: ["PulmoEase", "RespiraKit"],
      monthlyMeetings: 21,
      successRate: 79,
      avatar: "https://api.dicebear.com/8.x/initials/svg?seed=Sara%20DSouza"
    }
  ];

  const appointments = [
    {
      id: "apt-1",
      doctor: "doc-1",
      medicalRepresentative: "mr-1",
      doctorName: "Dr. Anika Rao",
      mrName: "Rohan Mehta",
      title: "CardioRelief XR clinical update",
      date: addDays(1),
      slot: "09:30 AM",
      purpose: "Discuss recent cardiac outcomes and patient adherence pack.",
      productNotes: "Bring summary of latest trial and dosage comparison.",
      status: "pending",
      channel: "In-person",
      location: "CityCare Heart Institute",
      priority: "High",
      createdBy: "usr-mr"
    },
    {
      id: "apt-2",
      doctor: "doc-2",
      medicalRepresentative: "mr-3",
      doctorName: "Dr. Kabir Shah",
      mrName: "Aarav Joshi",
      title: "GlucoTrack Pen education",
      date: addDays(2),
      slot: "01:30 PM",
      purpose: "Device walkthrough and patient onboarding workflow.",
      productNotes: "Include starter kit inventory and training video link.",
      status: "approved",
      channel: "Video call",
      location: "Microsoft Teams",
      priority: "Normal",
      createdBy: "usr-mr"
    },
    {
      id: "apt-3",
      doctor: "doc-3",
      medicalRepresentative: "mr-2",
      doctorName: "Dr. Meera Kulkarni",
      mrName: "Priya Nair",
      title: "NeuroCalm formulary review",
      date: addDays(4),
      slot: "12:00 PM",
      purpose: "Review safety profile and prescription support material.",
      productNotes: "Send one-page safety summary before visit.",
      status: "pending",
      channel: "In-person",
      location: "NeuroWell Clinic",
      priority: "Normal",
      createdBy: "usr-mr"
    },
    {
      id: "apt-4",
      doctor: "doc-4",
      medicalRepresentative: "mr-4",
      doctorName: "Dr. Farhan Ansari",
      mrName: "Sara D'Souza",
      title: "PulmoEase inhaler comparison",
      date: addDays(6),
      slot: "02:00 PM",
      purpose: "Share new inhaler device comparison and patient demo.",
      productNotes: "Carry demo unit and multilingual patient leaflet.",
      status: "approved",
      channel: "In-person",
      location: "BreathPlus Care Center",
      priority: "High",
      createdBy: "usr-mr"
    },
    {
      id: "apt-5",
      doctor: "doc-1",
      medicalRepresentative: "mr-2",
      doctorName: "Dr. Anika Rao",
      mrName: "Priya Nair",
      title: "Quarterly cardiology portfolio recap",
      date: addDays(-3),
      slot: "03:30 PM",
      purpose: "Completed portfolio recap and next-quarter sample planning.",
      productNotes: "Action item: share digital patient assistance form.",
      status: "completed",
      channel: "Video call",
      location: "Google Meet",
      priority: "Normal",
      createdBy: "usr-mr"
    },
    {
      id: "apt-6",
      doctor: "doc-2",
      medicalRepresentative: "mr-1",
      doctorName: "Dr. Kabir Shah",
      mrName: "Rohan Mehta",
      title: "GlucoBalance campaign alignment",
      date: addDays(-7),
      slot: "10:00 AM",
      purpose: "Discussed clinic education day and sample request limits.",
      productNotes: "Follow-up required with compliance team.",
      status: "rejected",
      channel: "In-person",
      location: "Apex Multispeciality Hospital",
      priority: "Low",
      createdBy: "usr-mr"
    }
  ];

  const notifications = [
    {
      id: "ntf-1",
      title: "Approval needed",
      message: "Rohan requested a meeting with Dr. Anika Rao tomorrow at 09:30 AM.",
      type: "warning",
      userRole: "doctor",
      read: false,
      appointmentId: "apt-1",
      createdAt: new Date().toISOString()
    },
    {
      id: "ntf-2",
      title: "Meeting approved",
      message: "Dr. Kabir Shah approved Aarav's GlucoTrack Pen education slot.",
      type: "success",
      userRole: "mr",
      read: false,
      appointmentId: "apt-2",
      createdAt: new Date(Date.now() - 3600 * 1000).toISOString()
    },
    {
      id: "ntf-3",
      title: "Weekly report ready",
      message: "Admin analytics report for DR-MR meeting activity is ready.",
      type: "info",
      userRole: "admin",
      read: true,
      appointmentId: "",
      createdAt: new Date(Date.now() - 7200 * 1000).toISOString()
    }
  ];

  const reports = [
    {
      id: "rpt-1",
      title: "Monthly Appointment Trends",
      type: "Analytics",
      ownerRole: "admin",
      period: "May 2026",
      status: "Ready",
      metrics: [
        { label: "Total meetings", value: "146" },
        { label: "Approval rate", value: "84%" },
        { label: "Avg. response", value: "4.2 hrs" }
      ],
      generatedAt: new Date().toISOString()
    },
    {
      id: "rpt-2",
      title: "Doctor Performance Summary",
      type: "Doctor",
      ownerRole: "doctor",
      period: "Q2 2026",
      status: "Ready",
      metrics: [
        { label: "Approved meetings", value: "52" },
        { label: "Pending requests", value: "11" },
        { label: "Visit quality", value: "92%" }
      ],
      generatedAt: new Date(Date.now() - 86400 * 1000).toISOString()
    },
    {
      id: "rpt-3",
      title: "MR Territory Activity",
      type: "MR",
      ownerRole: "mr",
      period: "Last 30 days",
      status: "Ready",
      metrics: [
        { label: "Booked visits", value: "80" },
        { label: "Completed visits", value: "64" },
        { label: "Follow-ups", value: "21" }
      ],
      generatedAt: new Date(Date.now() - 2 * 86400 * 1000).toISOString()
    }
  ];

  return { users, doctors, medicalRepresentatives, appointments, notifications, reports };
};
