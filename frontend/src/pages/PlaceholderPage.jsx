import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const PlaceholderPage = ({ title }) => {
  const navigate = useNavigate();
  return (
    <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '60vh' }}>
      <Card className="text-center border-0 shadow-sm p-5 rounded-4" style={{ maxWidth: '500px' }}>
        <div className="fs-1 text-primary mb-4">
          <i className="bi bi-gear-wide-connected"></i>
        </div>
        <h2 className="fw-bold mb-3">{title}</h2>
        <p className="text-muted mb-4">
          We're fine-tuning this module for the next production release. Stay tuned for advanced clinical features!
        </p>
        <Button variant="primary" className="btn-primary-custom" onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </Button>
      </Card>
    </div>
  );
};

export default PlaceholderPage;
