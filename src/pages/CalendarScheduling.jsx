import { Alert } from "react-bootstrap";
import AppointmentTable from "../components/AppointmentTable.jsx";
import CalendarBoard from "../components/CalendarBoard.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { useData } from "../context/DataContext.jsx";

const CalendarScheduling = () => {
  const { appointments, updateAppointment } = useData();

  return (
    <>
      <PageHeader
        eyebrow="Calendar scheduling"
        title="Drag meetings across the weekly plan"
        description="Move appointment cards to reschedule dates, then approve or complete items from the table."
      />
      <Alert variant="primary" className="soft-alert">
        Drag an appointment card to another day column to update its date.
      </Alert>
      <CalendarBoard
        appointments={appointments}
        onMove={(id, payload) => updateAppointment(id, payload)}
      />
      <div className="mt-4">
        <AppointmentTable
          appointments={appointments}
          onStatusChange={(id, status) => updateAppointment(id, { status })}
        />
      </div>
    </>
  );
};

export default CalendarScheduling;
