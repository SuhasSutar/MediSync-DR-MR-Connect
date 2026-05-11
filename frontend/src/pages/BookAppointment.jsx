import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const BookAppointment = () => {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/doctors');
        setDoctors(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchDoctors();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/appointments', {
        doctorId: selectedDoctor,
        date,
        time,
        notes
      });
      setMessage('Appointment requested successfully!');
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      setMessage('Error booking appointment');
    }
    setLoading(false);
  };

  return (
    <div className="book-appointment">
      <h2 className="fw-bold mb-4">Request New Appointment</h2>
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="border-0 shadow-sm rounded-4 p-4">
            {message && <Alert variant={message.includes('Error') ? 'danger' : 'success'}>{message}</Alert>}
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-4">
                <Form.Label className="fw-bold">Select Doctor</Form.Label>
                <Form.Select 
                  value={selectedDoctor} 
                  onChange={(e) => setSelectedDoctor(e.target.value)} 
                  required
                  className="py-2"
                >
                  <option value="">Choose a doctor...</option>
                  {doctors.map(d => (
                    <option key={d._id} value={d.user?._id}>
                      {d.user?.name} - {d.specialty} ({d.hospital})
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <Row className="mb-4">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="fw-bold">Date</Form.Label>
                    <Form.Control 
                      type="date" 
                      value={date} 
                      onChange={(e) => setDate(e.target.value)} 
                      required 
                      className="py-2"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="fw-bold">Preferred Time</Form.Label>
                    <Form.Control 
                      type="time" 
                      value={time} 
                      onChange={(e) => setTime(e.target.value)} 
                      required 
                      className="py-2"
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-4">
                <Form.Label className="fw-bold">Agenda / Notes</Form.Label>
                <Form.Control 
                  as="textarea" 
                  rows={4} 
                  placeholder="Detail the drug updates or medical assets you'll be presenting..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="py-2"
                />
              </Form.Group>

              <div className="d-flex gap-3">
                <Button variant="primary" type="submit" className="btn-primary-custom px-5" disabled={loading}>
                  {loading ? 'Submitting...' : 'Send Request'}
                </Button>
                <Button variant="light" onClick={() => navigate('/dashboard')} className="px-5 rounded-pill">Cancel</Button>
              </div>
            </Form>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default BookAppointment;
