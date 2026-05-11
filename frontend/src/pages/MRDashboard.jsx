import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Table, Badge } from 'react-bootstrap';
import axios from 'axios';
import { Link } from 'react-router-dom';

const MRDashboard = () => {
  const [stats, setStats] = useState({ totalRequests: 0, approved: 0, rejected: 0, pending: 0 });
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsRes = await axios.get('http://localhost:5000/api/stats');
        const historyRes = await axios.get('http://localhost:5000/api/appointments');
        setStats(statsRes.data);
        setHistory(historyRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="mr-dashboard">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">MR Performance Dashboard</h2>
        <Link to="/book">
          <Button className="btn-primary-custom px-4">
            <i className="bi bi-plus-lg me-2"></i>New Appointment
          </Button>
        </Link>
      </div>

      <Row className="mb-4">
        {[
          { label: 'Total Requests', value: stats.totalRequests, icon: 'bi-send', color: 'primary' },
          { label: 'Approved', value: stats.approved, icon: 'bi-check-all', color: 'success' },
          { label: 'Rejected', value: stats.rejected, icon: 'bi-x-circle', color: 'danger' },
          { label: 'Pending', value: stats.pending, icon: 'bi-hourglass-split', color: 'warning' }
        ].map((s, idx) => (
          <Col md={3} key={idx} className="mb-3">
            <Card className="border-0 shadow-sm card-custom p-3">
              <div className="d-flex align-items-center">
                <div className={`bg-${s.color} bg-opacity-10 text-${s.color} p-3 rounded-circle me-3`}>
                  <i className={`bi ${s.icon} fs-4`}></i>
                </div>
                <div>
                  <div className="text-muted small">{s.label}</div>
                  <h3 className="fw-bold mb-0">{s.value}</h3>
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Card className="border-0 shadow-sm rounded-4">
        <Card.Body className="p-4">
          <h5 className="fw-bold mb-4">Appointment History</h5>
          <Table responsive hover borderless className="align-middle">
            <thead className="bg-light text-muted small uppercase">
              <tr>
                <th>Doctor</th>
                <th>Specialty</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {history.length === 0 ? (
                <tr><td colSpan="5" className="text-center py-4 text-muted">No appointments found</td></tr>
              ) : (
                history.map((h, idx) => (
                  <tr key={idx} className="border-bottom last-border-0">
                    <td>
                      <div className="fw-bold">{h.doctor?.name}</div>
                      <div className="text-muted small">{h.doctor?.email}</div>
                    </td>
                    <td><Badge bg="info" className="bg-opacity-10 text-info px-3 py-2 rounded-pill fw-normal">{h.doctor?.specialty || 'General'}</Badge></td>
                    <td>
                      <div className="fw-bold">{h.date}</div>
                      <div className="text-muted small">{h.time}</div>
                    </td>
                    <td>
                      <Badge 
                        bg={h.status === 'approved' ? 'success' : h.status === 'pending' ? 'warning' : 'danger'} 
                        className="rounded-pill px-3 py-2"
                      >
                        {h.status.toUpperCase()}
                      </Badge>
                    </td>
                    <td>
                      <Button variant="light" size="sm" className="rounded-circle"><i className="bi bi-three-dots"></i></Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </div>
  );
};

export default MRDashboard;
