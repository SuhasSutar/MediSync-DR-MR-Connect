import { Button } from "react-bootstrap";

const PageHeader = ({ eyebrow, title, description, actionLabel, actionIcon, onAction }) => (
  <div className="page-header">
    <div>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
    {actionLabel && (
      <Button onClick={onAction} className="btn-soft">
        {actionIcon && <i className={`bi ${actionIcon} me-2`} />}
        {actionLabel}
      </Button>
    )}
  </div>
);

export default PageHeader;
