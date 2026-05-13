import { Card } from "react-bootstrap";
import StatusBadge from "./StatusBadge.jsx";

const dayLabels = ["Today", "Tomorrow", "Day 3", "Day 4", "Day 5"];

const toDateString = (offset) => {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
};

const CalendarBoard = ({ appointments = [], onMove }) => {
  const days = dayLabels.map((label, index) => ({
    label,
    date: toDateString(index)
  }));

  const handleDrop = (event, date) => {
    const id = event.dataTransfer.getData("appointmentId");
    if (id) {
      onMove?.(id, { date });
    }
  };

  return (
    <div className="calendar-board">
      {days.map((day) => {
        const items = appointments.filter((appointment) => appointment.date === day.date);

        return (
          <Card
            key={day.date}
            className="calendar-column border-0"
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => handleDrop(event, day.date)}
          >
            <Card.Body>
              <div className="calendar-day">
                <span>{day.label}</span>
                <strong>{day.date}</strong>
              </div>
              <div className="calendar-items">
                {items.length === 0 && <div className="empty-slot">Open schedule</div>}
                {items.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="calendar-item"
                    draggable
                    onDragStart={(event) =>
                      event.dataTransfer.setData("appointmentId", appointment.id)
                    }
                  >
                    <div>
                      <strong>{appointment.slot}</strong>
                      <span>{appointment.title}</span>
                    </div>
                    <StatusBadge status={appointment.status} />
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        );
      })}
    </div>
  );
};

export default CalendarBoard;
