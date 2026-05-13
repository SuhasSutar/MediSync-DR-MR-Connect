import { Col, Row } from "react-bootstrap";
import AppointmentTable from "../components/AppointmentTable.jsx";
import ChartPanel from "../components/ChartPanel.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import NotificationList from "../components/NotificationList.jsx";
import PageHeader from "../components/PageHeader.jsx";
import StatCard from "../components/StatCard.jsx";
import { useData } from "../context/DataContext.jsx";

const DoctorDashboard = () => {
  const { appointments, notifications, stats, loading, updateAppointment } = useData();

  if (loading && !stats) {
    return <LoadingSpinner label="Loading doctor dashboard" />;
  }

  const pending = appointments.filter((item) => item.status === "pending");
  const upcoming = appointments.filter((item) => ["pending", "approved"].includes(item.status));

  return (
    <>
      <PageHeader
        eyebrow="Doctor dashboard"
        title="Review MR meetings with clinical context"
        description="Approve requests, track visit history, and keep the monthly schedule tidy."
      />
      <Row className="g-4 mb-4">
        <Col md={6} xl={3}>
          <StatCard icon="bi-calendar-check" label="Total meetings" value={stats?.totalMeetings || 0} />
        </Col>
        <Col md={6} xl={3}>
          <StatCard
            icon="bi-hourglass-split"
            label="Pending approvals"
            value={stats?.pendingApprovals || pending.length}
            tone="warning"
          />
        </Col>
        <Col md={6} xl={3}>
          <StatCard
            icon="bi-check-circle"
            label="Approval rate"
            value={`${stats?.approvalRate || 0}%`}
            tone="success"
          />
        </Col>
        <Col md={6} xl={3}>
          <StatCard
            icon="bi-bell"
            label="Notifications"
            value={stats?.notificationCount || 0}
            tone="info"
          />
        </Col>
      </Row>
      <Row className="g-4 mb-4">
        <Col xl={8}>
          <ChartPanel
            title="Monthly meetings"
            subtitle="Appointments, approvals, and rejection trend"
            data={stats?.trendData || []}
            dataKeys={[
              { name: "appointments", label: "Appointments" },
              { name: "approved", label: "Approved", color: "#20c997" },
              { name: "rejected", label: "Rejected", color: "#dc3545" }
            ]}
          />
        </Col>
        <Col xl={4}>
          <NotificationList notifications={notifications} limit={4} />
        </Col>
      </Row>
      <AppointmentTable
        appointments={upcoming}
        onStatusChange={(id, status) => updateAppointment(id, { status })}
      />
    </>
  );
};

export default DoctorDashboard;
