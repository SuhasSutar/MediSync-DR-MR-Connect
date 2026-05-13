import { Card } from "react-bootstrap";

const StatCard = ({ icon, label, value, tone = "primary", delta }) => (
  <Card className="stat-card border-0 h-100">
    <Card.Body>
      <div className={`stat-icon text-bg-${tone}`}>
        <i className={`bi ${icon}`} />
      </div>
      <span className="stat-label">{label}</span>
      <div className="stat-value">{value}</div>
      {delta && <span className="stat-delta">{delta}</span>}
    </Card.Body>
  </Card>
);

export default StatCard;
