import { Button, Card, Col, Row, Table } from "react-bootstrap";
import PageHeader from "../components/PageHeader.jsx";
import { useData } from "../context/DataContext.jsx";
import { exportCsv } from "../utils/exportCsv.js";

const ReportsPage = () => {
  const { appointments, reports } = useData();

  const exportAppointments = () => {
    exportCsv("medisync-appointments.csv", [
      ["Title", "Doctor", "MR", "Date", "Slot", "Status", "Channel"],
      ...appointments.map((appointment) => [
        appointment.title,
        appointment.doctorName,
        appointment.mrName,
        appointment.date,
        appointment.slot,
        appointment.status,
        appointment.channel
      ])
    ]);
  };

  return (
    <>
      <PageHeader
        eyebrow="Reports"
        title="Exportable healthcare operations reports"
        description="Review generated summaries and export appointment records for offline analysis."
        actionLabel="Export CSV"
        actionIcon="bi-download"
        onAction={exportAppointments}
      />
      <Row className="g-4 mb-4">
        {reports.map((report) => (
          <Col md={6} xl={4} key={report.id}>
            <Card className="report-card border-0 h-100">
              <Card.Body>
                <div className="d-flex justify-content-between gap-3">
                  <span className="section-eyebrow">{report.type}</span>
                  <span className="report-status">{report.status}</span>
                </div>
                <h5>{report.title}</h5>
                <p>{report.period}</p>
                <div className="report-metrics">
                  {report.metrics?.map((metric) => (
                    <div key={metric.label}>
                      <span>{metric.label}</span>
                      <strong>{metric.value}</strong>
                    </div>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      <Card className="dashboard-card border-0">
        <Card.Body>
          <div className="table-toolbar">
            <div>
              <h5>Appointment report data</h5>
              <span>{appointments.length} rows available</span>
            </div>
            <Button variant="outline-primary" onClick={exportAppointments}>
              <i className="bi bi-download me-2" />
              CSV
            </Button>
          </div>
          <div className="table-responsive">
            <Table hover className="align-middle app-table mb-0">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Doctor</th>
                  <th>MR</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appointment) => (
                  <tr key={appointment.id}>
                    <td>{appointment.title}</td>
                    <td>{appointment.doctorName}</td>
                    <td>{appointment.mrName}</td>
                    <td>{appointment.date}</td>
                    <td className="text-capitalize">{appointment.status}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>
    </>
  );
};

export default ReportsPage;
