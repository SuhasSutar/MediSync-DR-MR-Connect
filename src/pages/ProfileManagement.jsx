import { useState } from "react";
import { Alert, Button, Card, Col, Form, Image, Row } from "react-bootstrap";
import PageHeader from "../components/PageHeader.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

const ProfileManagement = () => {
  const { user, setUser } = useAuth();
  const { pushToast } = useToast();
  const [profile, setProfile] = useState(user);
  const [saved, setSaved] = useState(false);

  const updateField = (field, value) => {
    setProfile((current) => ({ ...current, [field]: value }));
  };

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => updateField("avatar", reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setUser(profile);
    localStorage.setItem("medisync_user", JSON.stringify(profile));
    setSaved(true);
    pushToast("Profile updated for this browser session.", "success", "Profile saved");
  };

  return (
    <>
      <PageHeader
        eyebrow="Profile management"
        title="Manage your workspace profile"
        description="Update contact details, department context, and avatar for the demo session."
      />
      <Row className="g-4">
        <Col lg={4}>
          <Card className="dashboard-card border-0 text-center">
            <Card.Body>
              <Image src={profile?.avatar} roundedCircle className="profile-avatar" />
              <h4>{profile?.name}</h4>
              <p className="text-capitalize">{profile?.role}</p>
              <Form.Group controlId="avatarUpload" className="mt-3">
                <Form.Label className="btn btn-outline-primary mb-0">
                  <i className="bi bi-upload me-2" />
                  Upload image
                </Form.Label>
                <Form.Control type="file" accept="image/*" onChange={handleImageUpload} hidden />
              </Form.Group>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={8}>
          <Card className="dashboard-card border-0">
            <Card.Body>
              {saved && <Alert variant="success">Profile changes saved locally.</Alert>}
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Name</Form.Label>
                      <Form.Control
                        value={profile?.name || ""}
                        onChange={(event) => updateField("name", event.target.value)}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control value={profile?.email || ""} disabled />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Phone</Form.Label>
                      <Form.Control
                        value={profile?.phone || ""}
                        onChange={(event) => updateField("phone", event.target.value)}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Location</Form.Label>
                      <Form.Control
                        value={profile?.location || ""}
                        onChange={(event) => updateField("location", event.target.value)}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Department</Form.Label>
                      <Form.Control
                        value={profile?.department || ""}
                        onChange={(event) => updateField("department", event.target.value)}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Role</Form.Label>
                      <Form.Control value={profile?.role || ""} disabled className="text-capitalize" />
                    </Form.Group>
                  </Col>
                  <Col md={12}>
                    <Form.Group className="mb-4">
                      <Form.Label>Bio</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={4}
                        value={profile?.bio || ""}
                        onChange={(event) => updateField("bio", event.target.value)}
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Button type="submit">
                  <i className="bi bi-save me-2" />
                  Save profile
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default ProfileManagement;
