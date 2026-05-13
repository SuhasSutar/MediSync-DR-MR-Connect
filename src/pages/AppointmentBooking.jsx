import { useMemo, useState } from "react";
import { Alert, Button, Card, Col, Form, Row, Spinner } from "react-bootstrap";
import AppointmentTable from "../components/AppointmentTable.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { useData } from "../context/DataContext.jsx";

const today = new Date().toISOString().slice(0, 10);

const AppointmentBooking = () => {
  const {
    appointments,
    doctors,
    medicalRepresentatives,
    createAppointment,
    updateAppointment
  } = useData();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    doctorId: "",
    medicalRepresentativeId: "",
    title: "",
    date: today,
    slot: "",
    channel: "In-person",
    priority: "Normal",
    purpose: "",
    productNotes: ""
  });

  const selectedDoctor = useMemo(
    () => doctors.find((doctor) => doctor.id === form.doctorId),
    [doctors, form.doctorId]
  );

  const handleChange = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
      ...(field === "doctorId" ? { slot: "" } : {})
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.doctorId || !form.date || !form.slot) {
      setError("Select a doctor, date, and available time slot.");
      return;
    }

    setSaving(true);

    try {
      await createAppointment(form);
      setForm({
        doctorId: "",
        medicalRepresentativeId: "",
        title: "",
        date: today,
        slot: "",
        channel: "In-person",
        priority: "Normal",
        purpose: "",
        productNotes: ""
      });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to create appointment.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Appointment booking"
        title="Request a doctor meeting"
        description="Select a doctor, reserve an available slot, and attach product discussion notes."
      />
      <Row className="g-4 mb-4">
        <Col xl={5}>
          <Card className="dashboard-card border-0">
            <Card.Body>
              <div className="card-heading">
                <div>
                  <h5>New appointment request</h5>
                  <span>Status starts as pending until the doctor reviews it</span>
                </div>
              </div>
              {error && <Alert variant="danger">{error}</Alert>}
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Doctor</Form.Label>
                  <Form.Select
                    value={form.doctorId}
                    onChange={(event) => handleChange("doctorId", event.target.value)}
                    required
                  >
                    <option value="">Choose doctor</option>
                    {doctors.map((doctor) => (
                      <option key={doctor.id} value={doctor.id}>
                        {doctor.name} - {doctor.specialty}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Medical representative</Form.Label>
                  <Form.Select
                    value={form.medicalRepresentativeId}
                    onChange={(event) =>
                      handleChange("medicalRepresentativeId", event.target.value)
                    }
                  >
                    <option value="">Use default MR</option>
                    {medicalRepresentatives.map((mr) => (
                      <option key={mr.id} value={mr.id}>
                        {mr.name} - {mr.company}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Date</Form.Label>
                      <Form.Control
                        type="date"
                        min={today}
                        value={form.date}
                        onChange={(event) => handleChange("date", event.target.value)}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Slot</Form.Label>
                      <Form.Select
                        value={form.slot}
                        onChange={(event) => handleChange("slot", event.target.value)}
                        required
                        disabled={!selectedDoctor}
                      >
                        <option value="">Choose slot</option>
                        {selectedDoctor?.availableSlots?.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-3">
                  <Form.Label>Meeting title</Form.Label>
                  <Form.Control
                    value={form.title}
                    onChange={(event) => handleChange("title", event.target.value)}
                    placeholder="Product discussion title"
                  />
                </Form.Group>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Channel</Form.Label>
                      <Form.Select
                        value={form.channel}
                        onChange={(event) => handleChange("channel", event.target.value)}
                      >
                        <option>In-person</option>
                        <option>Video call</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Priority</Form.Label>
                      <Form.Select
                        value={form.priority}
                        onChange={(event) => handleChange("priority", event.target.value)}
                      >
                        <option>Low</option>
                        <option>Normal</option>
                        <option>High</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-3">
                  <Form.Label>Purpose</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={form.purpose}
                    onChange={(event) => handleChange("purpose", event.target.value)}
                    placeholder="Reason for the visit"
                  />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Product notes upload</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={form.productNotes}
                    onChange={(event) => handleChange("productNotes", event.target.value)}
                    placeholder="Paste product notes, links, or preparation checklist"
                  />
                </Form.Group>
                <Button type="submit" disabled={saving} className="w-100">
                  {saving ? (
                    <>
                      <Spinner size="sm" className="me-2" />
                      Submitting
                    </>
                  ) : (
                    "Submit appointment request"
                  )}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
        <Col xl={7}>
          <Row className="g-3">
            {doctors.map((doctor) => (
              <Col md={6} key={doctor.id}>
                <Card className="doctor-card border-0 h-100">
                  <Card.Body>
                    <div className="doctor-card-head">
                      <img src={doctor.avatar} alt="" />
                      <div>
                        <h5>{doctor.name}</h5>
                        <span>{doctor.specialty}</span>
                      </div>
                    </div>
                    <p>{doctor.hospital}</p>
                    <div className="slot-pills">
                      {doctor.availableSlots?.map((slot) => (
                        <button
                          type="button"
                          key={slot}
                          onClick={() =>
                            setForm((current) => ({ ...current, doctorId: doctor.id, slot }))
                          }
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>
      </Row>
      <AppointmentTable
        appointments={appointments}
        onStatusChange={(id, status) => updateAppointment(id, { status })}
      />
    </>
  );
};

export default AppointmentBooking;
