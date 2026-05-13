import { Col, Row } from "react-bootstrap";
import ChartPanel from "../components/ChartPanel.jsx";
import PageHeader from "../components/PageHeader.jsx";
import StatCard from "../components/StatCard.jsx";
import { useData } from "../context/DataContext.jsx";

const AnalyticsDashboard = () => {
  const { stats } = useData();

  return (
    <>
      <PageHeader
        eyebrow="Analytics"
        title="Scheduling intelligence"
        description="Measure appointment trends, doctor performance, MR activity, and approval quality."
      />
      <Row className="g-4 mb-4">
        <Col md={6} xl={3}>
          <StatCard icon="bi-activity" label="Completed" value={stats?.completedMeetings || 0} />
        </Col>
        <Col md={6} xl={3}>
          <StatCard icon="bi-clock-history" label="Pending" value={stats?.pendingApprovals || 0} tone="warning" />
        </Col>
        <Col md={6} xl={3}>
          <StatCard icon="bi-x-circle" label="Rejected" value={stats?.rejectedMeetings || 0} tone="danger" />
        </Col>
        <Col md={6} xl={3}>
          <StatCard icon="bi-percent" label="Approval rate" value={`${stats?.approvalRate || 0}%`} tone="success" />
        </Col>
      </Row>
      <Row className="g-4">
        <Col xl={7}>
          <ChartPanel
            title="Appointment trends"
            subtitle="Six month platform activity"
            data={stats?.trendData || []}
            dataKeys={[
              { name: "appointments", label: "Appointments" },
              { name: "approved", label: "Approved", color: "#20c997" },
              { name: "rejected", label: "Rejected", color: "#dc3545" }
            ]}
          />
        </Col>
        <Col xl={5}>
          <ChartPanel
            title="Doctor performance"
            subtitle="Meetings and approval rate by doctor"
            type="bar"
            data={stats?.doctorPerformance || []}
            dataKeys={[
              { name: "meetings", label: "Meetings" },
              { name: "approvalRate", label: "Approval rate", color: "#20c997" }
            ]}
          />
        </Col>
        <Col xl={12}>
          <ChartPanel
            title="MR statistics"
            subtitle="Monthly meetings and success rate by representative"
            type="bar"
            data={stats?.mrStatistics || []}
            dataKeys={[
              { name: "meetings", label: "Meetings" },
              { name: "successRate", label: "Success rate", color: "#6f42c1" }
            ]}
          />
        </Col>
      </Row>
    </>
  );
};

export default AnalyticsDashboard;
