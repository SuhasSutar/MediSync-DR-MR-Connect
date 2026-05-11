import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Table, Button, Badge } from 'react-bootstrap';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalDoctors: 0, totalMRs: 0, totalAppointments: 0 });
  const [loading, setLoading] = useState(true);

  const chartData = [
    { name: 'Doctors', count: stats.totalDoctors, color: '#0066FF' },
    { name: 'MRs', count: stats.totalMRs, color: '#00a3ad' },
    { name: 'Admins', count: stats.totalUsers - stats.totalDoctors - stats.totalMRs, color: '#6c757d' }
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/stats');
        setStats(res.data);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  return (
    <div className="admin-dashboard">
      <h2 className="fw-bold mb-4">System Administration</h2>
      
      <Row className="mb-4">
        {[
          { label: 'Total Platform Users', value: stats.totalUsers, icon: 'bi-people', color: 'primary' },
          { label: 'Verified Doctors', value: stats.totalDoctors, icon: 'bi-person-badge', color: 'success' },
          { label: 'Registered MRs', value: stats.totalMRs, icon: 'bi-person-vcard', color: 'info' },
          { label: 'Global Appointments', value: stats.totalAppointments, icon: 'bi-globe', color: 'warning' }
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
        <Col lg={7}>
          <Card className="border-0 shadow-sm p-4 rounded-4 h-100">
            <h5 className="fw-bold mb-4">User Distribution</h5>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip cursor={{fill: 'transparent'}} />
                  <Bar dataKey="count" radius={[10, 10, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
        <Col lg={5}>
          <Card className="border-0 shadow-sm p-4 rounded-4 h-100">
            <h5 className="fw-bold mb-4">Quick Actions</h5>
            <div className="d-grid gap-3">
              <Button variant="outline-primary" className="py-3 text-start ps-4 rounded-3 border-dashed">
                <i className="bi bi-person-plus me-3"></i>Add New Hospital Cluster
              </Button>
              <Button variant="outline-primary" className="py-3 text-start ps-4 rounded-3 border-dashed">
                <i className="bi bi-file-earmark-spreadsheet me-3"></i>Export Global Compliance Report
              </Button>
              <Button variant="outline-primary" className="py-3 text-start ps-4 rounded-3 border-dashed">
                <i className="bi bi-shield-lock me-3"></i>System Security Audit
              </Button>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AdminDashboard;
