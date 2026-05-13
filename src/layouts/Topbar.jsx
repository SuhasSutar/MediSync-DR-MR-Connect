import { Button, Dropdown, Image } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

const Topbar = ({ onMenu }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="app-topbar">
      <Button variant="link" className="menu-toggle" onClick={onMenu} title="Open menu">
        <i className="bi bi-list" />
      </Button>
      <div className="topbar-search">
        <i className="bi bi-search" />
        <span>Search doctors, meetings, reports</span>
      </div>
      <div className="topbar-actions">
        <Button variant="light" className="icon-button" onClick={toggleTheme} title="Toggle theme">
          <i className={`bi ${darkMode ? "bi-sun" : "bi-moon-stars"}`} />
        </Button>
        <Button as={Link} to="/appointments" className="btn-soft">
          <i className="bi bi-calendar-plus me-2" />
          Book
        </Button>
        <Dropdown align="end">
          <Dropdown.Toggle variant="light" className="profile-toggle">
            <Image src={user?.avatar} roundedCircle />
            <span>{user?.name}</span>
          </Dropdown.Toggle>
          <Dropdown.Menu>
            <Dropdown.Item as={Link} to="/profile">
              <i className="bi bi-person me-2" />
              Profile
            </Dropdown.Item>
            <Dropdown.Item as={Link} to="/settings">
              <i className="bi bi-sliders me-2" />
              Settings
            </Dropdown.Item>
            <Dropdown.Divider />
            <Dropdown.Item onClick={handleLogout}>
              <i className="bi bi-box-arrow-right me-2" />
              Logout
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </div>
    </header>
  );
};

export default Topbar;
