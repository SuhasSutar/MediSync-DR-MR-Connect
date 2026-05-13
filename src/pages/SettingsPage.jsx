import { Button, Card, Col, Form, Row } from "react-bootstrap";
import PageHeader from "../components/PageHeader.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

const SettingsPage = () => {
  const { darkMode, toggleTheme } = useTheme();
  const { pushToast } = useToast();

  return (
    <>
      <PageHeader
        eyebrow="Settings"
        title="Workspace preferences"
        description="Tune interface preferences, notification behavior, and deployment environment notes."
      />
      <Row className="g-4">
        <Col lg={6}>
          <Card className="dashboard-card border-0">
            <Card.Body>
              <div className="card-heading">
                <div>
                  <h5>Interface</h5>
                  <span>Saved in local browser storage</span>
                </div>
              </div>
              <div className="settings-row">
                <div>
                  <strong>Dark mode</strong>
                  <span>Switch dashboards to a low-light theme.</span>
                </div>
                <Form.Check type="switch" checked={darkMode} onChange={toggleTheme} />
              </div>
              <div className="settings-row">
                <div>
                  <strong>Toast notifications</strong>
                  <span>Show confirmations after booking or status updates.</span>
                </div>
                <Form.Check type="switch" defaultChecked />
              </div>
              <div className="settings-row">
                <div>
                  <strong>Auto refresh</strong>
                  <span>Recommended for live deployment monitoring.</span>
                </div>
                <Form.Check type="switch" />
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={6}>
          <Card className="dashboard-card border-0">
            <Card.Body>
              <div className="card-heading">
                <div>
                  <h5>Deployment variables</h5>
                  <span>Use free service environment settings</span>
                </div>
              </div>
              <div className="env-list">
                <code>VITE_API_URL</code>
                <code>MONGODB_URI</code>
                <code>JWT_SECRET</code>
                <code>FRONTEND_URL</code>
              </div>
              <Button
                className="mt-4"
                variant="outline-primary"
                onClick={() =>
                  pushToast("Environment checklist reviewed.", "info", "Settings")
                }
              >
                <i className="bi bi-check2-circle me-2" />
                Confirm checklist
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default SettingsPage;
