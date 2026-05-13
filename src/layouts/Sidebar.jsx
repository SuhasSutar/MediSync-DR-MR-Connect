import { Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/dashboard/admin", icon: "bi-grid-1x2", label: "Admin" },
  { to: "/dashboard/doctor", icon: "bi-heart-pulse", label: "Doctor" },
  { to: "/dashboard/mr", icon: "bi-briefcase", label: "MR" },
  { to: "/appointments", icon: "bi-calendar-plus", label: "Booking" },
  { to: "/calendar", icon: "bi-calendar3", label: "Calendar" },
  { to: "/notifications", icon: "bi-bell", label: "Alerts" },
  { to: "/analytics", icon: "bi-graph-up-arrow", label: "Analytics" },
  { to: "/reports", icon: "bi-file-earmark-bar-graph", label: "Reports" },
  { to: "/profile", icon: "bi-person-circle", label: "Profile" },
  { to: "/settings", icon: "bi-sliders", label: "Settings" }
];

const Sidebar = ({ show, onClose }) => (
  <aside className={`app-sidebar ${show ? "show" : ""}`}>
    <div className="brand-block">
      <div className="brand-mark">
        <i className="bi bi-hospital" />
      </div>
      <div>
        <strong>MediSync</strong>
        <span>DR-MR Connect</span>
      </div>
    </div>
    <Nav className="sidebar-nav">
      {navItems.map((item) => (
        <Nav.Link
          as={NavLink}
          to={item.to}
          key={item.to}
          onClick={onClose}
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <i className={`bi ${item.icon}`} />
          <span>{item.label}</span>
        </Nav.Link>
      ))}
    </Nav>
  </aside>
);

export default Sidebar;
