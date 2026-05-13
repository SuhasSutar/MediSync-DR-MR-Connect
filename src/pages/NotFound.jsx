import { Button, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

const NotFound = () => (
  <Container className="not-found">
    <div>
      <span className="section-eyebrow">404</span>
      <h1>Page not found</h1>
      <p>The route you requested is not part of this MediSync workspace.</p>
      <Button as={Link} to="/dashboard">
        Back to dashboard
      </Button>
    </div>
  </Container>
);

export default NotFound;
