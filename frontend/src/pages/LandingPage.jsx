import React from 'react';
import { Container, Nav, Navbar, Button, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const LandingPage = () => {
  return (
    <div className="landing-page">
      {/* Navigation */}
      <Navbar bg="white" expand="lg" className="py-3 shadow-sm sticky-top">
        <Container>
          <Navbar.Brand href="#home" className="fw-bold text-primary fs-3">
            <i className="bi bi-shield-plus me-2"></i>MediSync
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-center">
              <Nav.Link href="#features" className="me-3">Features</Nav.Link>
              <Nav.Link href="#workflow" className="me-3">Workflow</Nav.Link>
              <Nav.Link href="#pricing" className="me-3">Pricing</Nav.Link>
              <Link to="/login">
                <Button variant="primary" className="btn-primary-custom">Login</Button>
              </Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Hero Section */}
      <section className="hero-section py-5 bg-gradient">
        <Container>
          <Row className="align-items-center py-5">
            <Col lg={6}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="display-3 fw-bold mb-4">
                  Clinical Precision <br />
                  <span className="text-primary">in Motion</span>
                </h1>
                <p className="lead text-muted mb-5">
                  MediSync DR-MR Connect bridges the gap between busy clinics and pharmaceutical experts through real-time synchronization.
                </p>
                <div className="d-flex gap-3">
                  <Button size="lg" className="btn-primary-custom">Get Started Free</Button>
                  <Button size="lg" variant="outline-primary" className="rounded-pill">Watch Demo</Button>
                </div>
              </motion.div>
            </Col>
            <Col lg={6} className="text-center mt-5 mt-lg-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
              >
                <img 
                  src="https://img.freepik.com/free-vector/doctors-concept-illustration_114360-1515.jpg" 
                  alt="Healthcare" 
                  className="img-fluid rounded-circle shadow-lg"
                  style={{ maxWidth: '80%' }}
                />
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features */}
      <section id="features" className="py-5 bg-white">
        <Container className="py-5">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold">Comprehensive Suite</h2>
            <p className="text-muted">Designed to streamline medical interactions</p>
          </div>
          <Row>
            {[
              { icon: 'bi-calendar-check', title: 'Smart Scheduling', desc: 'AI-driven slots that respect clinical hours.' },
              { icon: 'bi-bell', title: 'Real-Time Alerts', desc: 'Instant notifications for approvals or cancellations.' },
              { icon: 'bi-graph-up', title: 'Advanced Analytics', desc: 'Detailed reports on interaction efficiency.' }
            ].map((f, i) => (
              <Col md={4} key={i} className="mb-4">
                <Card className="h-100 card-custom border-0 p-4">
                  <div className="fs-1 text-primary mb-3"><i className={f.icon}></i></div>
                  <Card.Title className="fw-bold fs-4">{f.title}</Card.Title>
                  <Card.Text className="text-muted">{f.desc}</Card.Text>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Workflow */}
      <section id="workflow" className="py-5 bg-light">
        <Container className="py-5">
          <Row className="align-items-center">
            <Col lg={5}>
              <h2 className="display-5 fw-bold mb-4">How it Works</h2>
              <div className="workflow-steps">
                {[
                  'MR selects a doctor slot',
                  'Doctor approves or rejects',
                  'Smart alerts sync with calendars',
                  'Interaction occurs with pre-loaded assets'
                ].map((step, i) => (
                  <div key={i} className="d-flex align-items-start mb-4">
                    <div className="bg-primary text-white rounded-circle me-3 px-3 py-2 fw-bold">{i+1}</div>
                    <p className="fs-5 mb-0">{step}</p>
                  </div>
                ))}
              </div>
            </Col>
            <Col lg={7}>
              <img 
                src="https://img.freepik.com/free-vector/modern-medical-service-concept_23-2148493132.jpg" 
                alt="Workflow" 
                className="img-fluid rounded shadow"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Footer */}
      <footer className="py-5 bg-dark text-white">
        <Container className="text-center">
          <h3 className="mb-4">MediSync Connect</h3>
          <p>© 2024 MediSync Connect. Clinical Precision in Motion.</p>
          <div className="d-flex justify-content-center gap-4 mt-4">
            <a href="#" className="text-white">Privacy Policy</a>
            <a href="#" className="text-white">Terms of Service</a>
            <a href="#" className="text-white">Contact</a>
          </div>
        </Container>
      </footer>
    </div>
  );
};

export default LandingPage;
