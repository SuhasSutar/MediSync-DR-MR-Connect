import { Button, Card, Col, Row } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import AppointmentTable from "../components/AppointmentTable.jsx";
import ChartPanel from "../components/ChartPanel.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import PageHeader from "../components/PageHeader.jsx";
import StatCard from "../components/StatCard.jsx";
import { useData } from "../context/DataContext.jsx";

const MRDashboard = () => {
  const navigate = useNavigate();
  const { appointments, doctors, stats, loading, updateAppointment } = useData();

  if (loading && !stats) {
    return <LoadingSpinner label="Loading MR dashboard" />;
  }

  const myAppointments = appointments.filter((item) => item.mrName);

  return (
    <>
      <PageHeader
        eyebrow="Medical representative dashboard"
        title="Plan visits, prepare product notes, and track status"
        description="Find available doctor slots and follow every request from booking to completion."
        actionLabel="Book appointment"
        actionIcon="bi-calendar-plus"
        onAction={() => navigate("/appointments")}
      />
      <Row className="g-4 mb-4">
        <Col md={6} xl={3}>
          <StatCard icon="bi-briefcase" label="My requests" value={myAppointments.length} />
        </Col>
        <Col md={6} xl={3}>
          <StatCard
            icon="bi-check2-circle"
            label="Approved"
            value={stats?.approvedMeetings || 0}
            tone="success"
          />
        </Col>
        <Col md={6} xl={3}>
          <StatCard
            icon="bi-hourglass"
            label="Pending"
            value={stats?.pendingApprovals || 0}
            tone="warning"
          />
        </Col>
        <Col md={6} xl={3}>
          <StatCard
            icon="bi-people"
            label="Doctors"
            value={stats?.totalDoctors || doctors.length}
            tone="info"
          />
        </Col>
      </Row>
      <Row className="g-4 mb-4">
        <Col xl={7}>
          <ChartPanel
            title="MR statistics"
            subtitle="Monthly meetings and success rate"
            type="bar"
            data={stats?.mrStatistics || []}
            dataKeys={[
              { name: "meetings", label: "Meetings" },
              { name: "successRate", label: "Success rate", color: "#20c997" }
            ]}
          />
        </Col>
        <Col xl={5}>
          <Card className="dashboard-card border-0 h-100">
            <Card.Body>
              <div className="card-heading">
                <div>
                  <h5>Available doctor slots</h5>
                  <span>{doctors.length} doctors open for visits</span>
                </div>
                <Button as={Link} to="/appointments" variant="outline-primary" size="sm">
                  <i className="bi bi-plus-lg" />
                </Button>
              </div>
              <div className="doctor-slot-list">
                {doctors.slice(0, 4).map((doctor) => (
                  <div key={doctor.id}>
                    <img src={doctor.avatar} alt="" />
                    <div>
                      <strong>{doctor.name}</strong>
                      <span>{doctor.specialty}</span>
                    </div>
                    <small>{doctor.availableSlots?.[0]}</small>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <AppointmentTable
        appointments={myAppointments}
        onStatusChange={(id, status) => updateAppointment(id, { status })}
      />
    </>
  );
};

export default MRDashboard;
