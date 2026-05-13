import { Card, ListGroup } from "react-bootstrap";

const iconByType = {
  success: "bi-check-circle",
  info: "bi-info-circle",
  warning: "bi-exclamation-triangle",
  danger: "bi-x-circle"
};

const NotificationList = ({ notifications = [], limit }) => {
  const visible = limit ? notifications.slice(0, limit) : notifications;

  return (
    <Card className="dashboard-card border-0 h-100">
      <Card.Body>
        <div className="card-heading">
          <div>
            <h5>Notifications</h5>
            <span>{notifications.filter((item) => !item.read).length} unread</span>
          </div>
        </div>
        <ListGroup variant="flush" className="notification-list">
          {visible.map((notification) => (
            <ListGroup.Item key={notification.id}>
              <div className={`notification-icon text-bg-${notification.type}`}>
                <i className={`bi ${iconByType[notification.type] || "bi-bell"}`} />
              </div>
              <div>
                <strong>{notification.title}</strong>
                <p>{notification.message}</p>
              </div>
            </ListGroup.Item>
          ))}
        </ListGroup>
      </Card.Body>
    </Card>
  );
};

export default NotificationList;
