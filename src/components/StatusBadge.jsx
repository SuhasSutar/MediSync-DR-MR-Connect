import { Badge } from "react-bootstrap";

const variants = {
  pending: "warning",
  approved: "success",
  rejected: "danger",
  completed: "primary"
};

const StatusBadge = ({ status }) => (
  <Badge bg={variants[status] || "secondary"} className="text-capitalize status-badge">
    {status}
  </Badge>
);

export default StatusBadge;
