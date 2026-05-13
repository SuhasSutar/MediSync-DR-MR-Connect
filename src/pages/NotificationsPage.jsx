import { Badge, Card, Col, ListGroup, Row } from "react-bootstrap";
import PageHeader from "../components/PageHeader.jsx";
import { useData } from "../context/DataContext.jsx";

const toneIcon = {
  success: "bi-check-circle",
  info: "bi-info-circle",
  warning: "bi-exclamation-triangle",
  danger: "bi-x-circle"
};

const NotificationsPage = () => {
  const { notifications } = useData();

  return (
    <>
      <PageHeader
        eyebrow="Notifications"
        title="Operational alerts"
        description="Review booking updates, doctor approvals, and system report notifications."
      />
      <Row className="g-4">
        <Col lg={8}>
          <Card className="dashboard-card border-0">
            <Card.Body>
              <ListGroup variant="flush" className="notification-list large">
                {notifications.map((notification) => (
                  <ListGroup.Item key={notification.id}>
                    <div className={`notification-icon text-bg-${notification.type}`}>
                      <i className={`bi ${toneIcon[notification.type]}`} />
                    </div>
                    <div>
                      <div className="d-flex align-items-center gap-2 flex-wrap">
                        <strong>{notification.title}</strong>
                        {!notification.read && <Badge bg="primary">New</Badge>}
                      </div>
                      <p>{notification.message}</p>
                    </div>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={4}>
          <Card className="dashboard-card border-0">
            <Card.Body>
              <div className="card-heading">
                <div>
                  <h5>Notification mix</h5>
                  <span>{notifications.length} total alerts</span>
                </div>
              </div>
              {["success", "warning", "info", "danger"].map((type) => (
                <div className="mix-row" key={type}>
                  <span className="text-capitalize">{type}</span>
                  <strong>{notifications.filter((item) => item.type === type).length}</strong>
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default NotificationsPage;
