import { useState } from "react";
import { Alert, Button, Card, Col, Container, Form, Row, Spinner } from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading } = useAuth();
  const { pushToast } = useToast();
  const [form, setForm] = useState({
    email: "suhas.sutar@hotmail.com",
    password: "123456"
  });
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      await login(form.email, form.password);
      pushToast("Welcome back to MediSync.", "success", "Login successful");
      navigate(location.state?.from?.pathname || "/dashboard", { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div className="login-page">
      <Container>
        <Row className="align-items-center justify-content-center min-vh-100 g-5">
          <Col lg={6} className="d-none d-lg-block">
            <Link to="/" className="brand-inline mb-4 d-inline-flex text-decoration-none">
              <span className="brand-mark">
                <i className="bi bi-hospital" />
              </span>
              MediSync DR-MR Connect
            </Link>
            <h1>Secure scheduling for doctor and MR coordination.</h1>
            <p>
              Sign in to access dashboards, booking workflows, calendar planning,
              notifications, analytics, reports, and settings.
            </p>
            <div className="login-proof">
              <span>
                <i className="bi bi-shield-lock" />
                JWT protected
              </span>
              <span>
                <i className="bi bi-database-check" />
                Atlas ready
              </span>
            </div>
          </Col>
          <Col sm={10} md={7} lg={5}>
            <Card className="login-card border-0">
              <Card.Body>
                <div className="mb-4">
                  <BadgeLabel />
                  <h2>Welcome back</h2>
                  <p>Use the demo credentials to enter the SaaS workspace.</p>
                </div>
                {error && <Alert variant="danger">{error}</Alert>}
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3" controlId="email">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      value={form.email}
                      onChange={(event) => setForm({ ...form, email: event.target.value })}
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-4" controlId="password">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      type="password"
                      value={form.password}
                      onChange={(event) => setForm({ ...form, password: event.target.value })}
                      required
                    />
                  </Form.Group>
                  <Button type="submit" className="w-100" size="lg" disabled={loading}>
                    {loading ? (
                      <>
                        <Spinner size="sm" className="me-2" />
                        Signing in
                      </>
                    ) : (
                      "Login"
                    )}
                  </Button>
                </Form>
                <div className="demo-credentials">
                  <strong>Demo</strong>
                  <span>suhas.sutar@hotmail.com / 123456</span>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

const BadgeLabel = () => <span className="section-eyebrow">Protected access</span>;

export default LoginPage;
