import { Spinner } from "react-bootstrap";

const LoadingSpinner = ({ label = "Loading" }) => (
  <div className="loading-shell" role="status" aria-live="polite">
    <Spinner animation="border" variant="primary" />
    <span>{label}</span>
  </div>
);

export default LoadingSpinner;
