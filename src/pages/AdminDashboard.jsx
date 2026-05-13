import { Card, Col, Row, Table } from "react-bootstrap";
import AppointmentTable from "../components/AppointmentTable.jsx";
import ChartPanel from "../components/ChartPanel.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import PageHeader from "../components/PageHeader.jsx";
import StatCard from "../components/StatCard.jsx";
import { useData } from "../context/DataContext.jsx";

const AdminDashboard = () => {
  const {
    appointments,
    doctors,
    medicalRepresentatives,
    stats,
    users,
    loading,
    updateAppointment
  } = useData();

  if (loading && !stats) {
    return <LoadingSpinner label="Loading admin dashboard" />;
  }

  return (
    <>
      <PageHeader
        eyebrow="Admin dashboard"
        title="System overview for DR-MR operations"
        description="Monitor users, doctors, medical representatives, appointments, and platform health."
      />
      <Row className="g-4 mb-4">
        <Col md={6} xl={3}>
          <StatCard icon="bi-calendar2-week" label="Total meetings" value={stats?.totalMeetings || 0} />
        </Col>
        <Col md={6} xl={3}>
          <StatCard icon="bi-person-vcard" label="Doctors" value={stats?.totalDoctors || doctors.length} tone="info" />
        </Col>
        <Col md={6} xl={3}>
          <StatCard
            icon="bi-briefcase"
            label="MRs"
            value={stats?.totalMRs || medicalRepresentatives.length}
            tone="success"
          />
        </Col>
        <Col md={6} xl={3}>
          <StatCard icon="bi-shield-check" label="Approval rate" value={`${stats?.approvalRate || 0}%`} tone="warning" />
        </Col>
      </Row>
      <Row className="g-4 mb-4">
        <Col xl={8}>
          <ChartPanel
            title="Appointment trends"
            subtitle="Monthly request and approval movement"
            data={stats?.trendData || []}
            dataKeys={[
              { name: "appointments", label: "Appointments" },
              { name: "approved", label: "Approved", color: "#20c997" }
            ]}
          />
        </Col>
        <Col xl={4}>
          <Card className="dashboard-card border-0 h-100">
            <Card.Body>
              <div className="card-heading">
                <div>
                  <h5>Users</h5>
                  <span>{users.length} active accounts</span>
                </div>
              </div>
              <Table className="app-table compact mb-0">
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>
                        <strong>{user.name}</strong>
                        <small>{user.email}</small>
                      </td>
                      <td className="text-end text-capitalize">{user.role}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <AppointmentTable
        appointments={appointments}
        onStatusChange={(id, status) => updateAppointment(id, { status })}
      />
    </>
  );
};

export default AdminDashboard;
