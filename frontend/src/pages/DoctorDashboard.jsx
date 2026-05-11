import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Table, Button, Badge } from 'react-bootstrap';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DoctorDashboard = () => {
  const [stats, setStats] = useState({ totalAppointments: 0, pending: 0, approved: 0, completed: 0 });
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const data = [
    { name: 'Mon', appointments: 4 },
    { name: 'Tue', appointments: 7 },
    { name: 'Wed', appointments: 5 },
    { name: 'Thu', appointments: 8 },
    { name: 'Fri', appointments: 12 },
    { name: 'Sat', appointments: 3 },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsRes = await axios.get('http://localhost:5000/api/stats');
        const appointmentsRes = await axios.get('http://localhost:5000/api/appointments');
        setStats(statsRes.data);
        setAppointments(appointmentsRes.data.slice(0, 5)); // Show latest 5
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  const handleStatusUpdate = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/appointments/${id}`, { status });
      // Refresh data
      const appointmentsRes = await axios.get('http://localhost:5000/api/appointments');
      setAppointments(appointmentsRes.data.slice(0, 5));
      const statsRes = await axios.get('http://localhost:5000/api/stats');
      setStats(statsRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="doctor-dashboard">
      <h2 className="fw-bold mb-4">Doctor Dashboard Overview</h2>
      
      {/* Stats Cards */}
      <Row className="mb-4">
        {[
          { label: 'Total Appointments', value: stats.totalAppointments, icon: 'bi-calendar-check', color: 'primary' },
          { label: 'Pending Approvals', value: stats.pending, icon: 'bi-clock-history', color: 'warning' },
          { label: 'Confirmed Meetings', value: stats.approved, icon: 'bi-check-circle', color: 'success' },
          { label: 'Completed', value: stats.completed, icon: 'bi-award', color: 'info' }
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

      <Row>
        {/* Charts */}
        <Col lg={8} className="mb-4">
          <Card className="border-0 shadow-sm p-4 h-100 rounded-4">
            <h5 className="fw-bold mb-4">Appointment Trends</h5>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer>
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Line type="monotone" dataKey="appointments" stroke="#0066FF" strokeWidth={3} dot={{ r: 6, fill: '#0066FF' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>

        {/* Recent Appointments */}
        <Col lg={4} className="mb-4">
          <Card className="border-0 shadow-sm h-100 rounded-4">
            <Card.Body className="p-4">
              <h5 className="fw-bold mb-4">Latest Requests</h5>
              {appointments.length === 0 ? (
                <p className="text-muted">No pending requests</p>
              ) : (
                appointments.map((app, idx) => (
                  <div key={idx} className="d-flex align-items-center mb-4 pb-3 border-bottom last-border-0">
                    <div className="bg-light p-3 rounded me-3 text-center" style={{ minWidth: '60px' }}>
                      <div className="fw-bold small">{app.date.split('-')[2]}</div>
                      <div className="text-muted smaller">OCT</div>
                    </div>
                    <div className="flex-grow-1">
                      <div className="fw-bold">{app.mr?.name || 'Medical Rep'}</div>
                      <div className="text-muted small">{app.time} • {app.mr?.email}</div>
                      <div className="mt-2">
                        {app.status === 'pending' ? (
                          <>
                            <Button variant="success" size="sm" className="me-2 rounded-pill px-3" onClick={() => handleStatusUpdate(app._id, 'approved')}>Approve</Button>
                            <Button variant="outline-danger" size="sm" className="rounded-pill px-3" onClick={() => handleStatusUpdate(app._id, 'rejected')}>Reject</Button>
                          </>
                        ) : (
                          <Badge bg={app.status === 'approved' ? 'success' : 'secondary'} className="rounded-pill px-3">{app.status}</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
              <Button variant="link" className="w-100 text-decoration-none mt-2">View All Appointments</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DoctorDashboard;
