import {
  Accordion,
  Badge,
  Button,
  Card,
  Col,
  Container,
  Navbar,
  Nav,
  Row
} from "react-bootstrap";
import { Link } from "react-router-dom";

const features = [
  ["bi-calendar2-check", "Smart Scheduling", "MRs request doctor slots with status tracking and automated alerts."],
  ["bi-shield-check", "Controlled Access", "JWT protected dashboards keep admin, doctor, and MR workflows organized."],
  ["bi-graph-up", "Healthcare Analytics", "Meeting trends, approval rates, territory performance, and reports in one place."],
  ["bi-bell", "Live Notifications", "Teams get updates as meetings move from request to approval and completion."]
];

const workflow = [
  "MR selects the doctor and product discussion.",
  "Available date and time slot are reserved.",
  "Doctor approves, rejects, or completes the request.",
  "Notifications and analytics update automatically."
];

const LandingPage = () => (
  <div className="landing-page">
    <Navbar expand="lg" className="landing-nav">
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand-inline">
          <span className="brand-mark">
            <i className="bi bi-hospital" />
          </span>
          MediSync DR-MR Connect
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="landing-nav" />
        <Navbar.Collapse id="landing-nav">
          <Nav className="mx-auto">
            <Nav.Link href="#features">Features</Nav.Link>
            <Nav.Link href="#workflow">Workflow</Nav.Link>
            <Nav.Link href="#pricing">Pricing</Nav.Link>
            <Nav.Link href="#faq">FAQ</Nav.Link>
          </Nav>
          <Button as={Link} to="/login" className="btn-soft">
            Sign in
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>

    <section className="hero-section">
      <Container>
        <Row className="align-items-center g-5">
          <Col lg={6}>
            <Badge bg="primary-subtle" text="primary" className="mb-3">
              Healthcare scheduling SaaS
            </Badge>
            <h1>MediSync DR-MR Connect</h1>
            <p>
              A production-style scheduling workspace for doctors, medical representatives,
              and administrators to coordinate compliant clinic meetings faster.
            </p>
            <div className="hero-actions">
              <Button as={Link} to="/login" size="lg">
                Launch demo
              </Button>
              <Button href="#preview" variant="outline-primary" size="lg">
                View dashboard
              </Button>
            </div>
            <div className="hero-metrics">
              <span>
                <strong>84%</strong>
                Approval rate
              </span>
              <span>
                <strong>4.2h</strong>
                Avg. response
              </span>
              <span>
                <strong>146</strong>
                Monthly visits
              </span>
            </div>
          </Col>
          <Col lg={6} id="preview">
            <div className="dashboard-preview">
              <div className="preview-topbar">
                <span />
                <span />
                <span />
              </div>
              <div className="preview-grid">
                <div className="preview-panel wide">
                  <small>Appointment trends</small>
                  <div className="preview-bars">
                    <i style={{ height: "42%" }} />
                    <i style={{ height: "64%" }} />
                    <i style={{ height: "52%" }} />
                    <i style={{ height: "78%" }} />
                    <i style={{ height: "90%" }} />
                  </div>
                </div>
                <div className="preview-panel">
                  <small>Pending</small>
                  <strong>12</strong>
                </div>
                <div className="preview-panel">
                  <small>Approved</small>
                  <strong>72</strong>
                </div>
                <div className="preview-panel list">
                  <span>Dr. Anika Rao</span>
                  <span>09:30 AM</span>
                  <span>Pending</span>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>

    <section id="features" className="section-pad">
      <Container>
        <div className="section-title">
          <span className="section-eyebrow">Features</span>
          <h2>Everything the field team needs to schedule responsibly</h2>
        </div>
        <Row className="g-4">
          {features.map(([icon, title, description]) => (
            <Col md={6} lg={3} key={title}>
              <Card className="feature-card border-0 h-100">
                <Card.Body>
                  <i className={`bi ${icon}`} />
                  <h5>{title}</h5>
                  <p>{description}</p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>

    <section id="workflow" className="section-pad workflow-section">
      <Container>
        <Row className="align-items-center g-4">
          <Col lg={5}>
            <span className="section-eyebrow">Workflow</span>
            <h2>From request to approved visit without spreadsheet drift</h2>
            <p>
              Each request moves through a clear doctor approval flow with notifications,
              reporting, and dashboard context for every role.
            </p>
          </Col>
          <Col lg={7}>
            <div className="workflow-steps">
              {workflow.map((item, index) => (
                <div key={item}>
                  <strong>{index + 1}</strong>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>

    <section id="pricing" className="section-pad">
      <Container>
        <div className="section-title">
          <span className="section-eyebrow">Pricing</span>
          <h2>Built with free-tier friendly services</h2>
        </div>
        <Row className="g-4 justify-content-center">
          {["Starter", "Clinic", "Network"].map((plan, index) => (
            <Col md={4} key={plan}>
              <Card className={`pricing-card border-0 h-100 ${index === 1 ? "featured" : ""}`}>
                <Card.Body>
                  <Badge bg={index === 1 ? "primary" : "light"} text={index === 1 ? "white" : "dark"}>
                    {plan}
                  </Badge>
                  <h3>{index === 0 ? "Free" : "Free tier"}</h3>
                  <p>React, Express, MongoDB Atlas, Render, Vercel, and GitHub ready.</p>
                  <Button as={Link} to="/login" variant={index === 1 ? "primary" : "outline-primary"}>
                    Start demo
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>

    <section className="section-pad testimonials-section">
      <Container>
        <Row className="g-4">
          {[
            ["Dr. Anika Rao", "The approval queue makes MR visits easier to review between clinics."],
            ["Rohan Mehta", "I can book, track, and prepare product notes from one clean workspace."],
            ["Admin Team", "The analytics view gives us a reliable operating pulse."]
          ].map(([name, quote]) => (
            <Col md={4} key={name}>
              <Card className="testimonial-card border-0 h-100">
                <Card.Body>
                  <i className="bi bi-quote" />
                  <p>{quote}</p>
                  <strong>{name}</strong>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>

    <section id="faq" className="section-pad">
      <Container>
        <Row className="justify-content-center">
          <Col lg={8}>
            <div className="section-title">
              <span className="section-eyebrow">FAQ</span>
              <h2>Deployment and demo notes</h2>
            </div>
            <Accordion defaultActiveKey="0">
              <Accordion.Item eventKey="0">
                <Accordion.Header>Which credentials open the demo?</Accordion.Header>
                <Accordion.Body>
                  Use suhas.sutar@hotmail.com with password 123456.
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="1">
                <Accordion.Header>Which database does this use?</Accordion.Header>
                <Accordion.Body>
                  MongoDB Atlas Free Tier in production, with seeded fallback data for local demos.
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="2">
                <Accordion.Header>Can it deploy on free services?</Accordion.Header>
                <Accordion.Body>
                  Yes. The frontend is Vercel-ready and the backend includes Render free-tier config.
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </Col>
        </Row>
      </Container>
    </section>

    <footer className="landing-footer">
      <Container className="d-flex flex-column flex-md-row justify-content-between gap-3">
        <span>MediSync DR-MR Connect</span>
        <span>React + Express + MongoDB Atlas</span>
      </Container>
    </footer>
  </div>
);

export default LandingPage;
