import { Button, Card, Form, Table } from "react-bootstrap";
import { useMemo, useState } from "react";
import StatusBadge from "./StatusBadge.jsx";

const AppointmentTable = ({ appointments = [], onStatusChange, compact = false }) => {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(() => {
    return appointments.filter((appointment) => {
      const matchesQuery = [
        appointment.title,
        appointment.doctorName,
        appointment.mrName,
        appointment.location
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesStatus = status === "all" || appointment.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [appointments, query, status]);

  return (
    <Card className="dashboard-card border-0">
      <Card.Body>
        <div className="table-toolbar">
          <div>
            <h5>Appointments</h5>
            <span>{filtered.length} records</span>
          </div>
          {!compact && (
            <div className="table-filters">
              <Form.Control
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search appointments"
                aria-label="Search appointments"
              />
              <Form.Select value={status} onChange={(event) => setStatus(event.target.value)}>
                <option value="all">All status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="completed">Completed</option>
                <option value="rejected">Rejected</option>
              </Form.Select>
            </div>
          )}
        </div>
        <div className="table-responsive">
          <Table hover className="align-middle app-table mb-0">
            <thead>
              <tr>
                <th>Meeting</th>
                <th>Doctor</th>
                <th>MR</th>
                <th>Date</th>
                <th>Status</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((appointment) => (
                <tr key={appointment.id}>
                  <td>
                    <strong>{appointment.title}</strong>
                    <small>{appointment.purpose}</small>
                  </td>
                  <td>{appointment.doctorName}</td>
                  <td>{appointment.mrName}</td>
                  <td>
                    {appointment.date}
                    <small>{appointment.slot}</small>
                  </td>
                  <td>
                    <StatusBadge status={appointment.status} />
                  </td>
                  <td className="text-end">
                    {appointment.status === "pending" ? (
                      <div className="action-buttons">
                        <Button
                          size="sm"
                          variant="outline-success"
                          title="Approve"
                          onClick={() => onStatusChange?.(appointment.id, "approved")}
                        >
                          <i className="bi bi-check2" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline-danger"
                          title="Reject"
                          onClick={() => onStatusChange?.(appointment.id, "rejected")}
                        >
                          <i className="bi bi-x-lg" />
                        </Button>
                      </div>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline-primary"
                        title="Mark completed"
                        onClick={() => onStatusChange?.(appointment.id, "completed")}
                      >
                        <i className="bi bi-flag" />
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </Card.Body>
    </Card>
  );
};

export default AppointmentTable;
