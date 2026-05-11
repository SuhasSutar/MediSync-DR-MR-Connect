import React, { useState } from 'react';
import { Nav, Navbar, Container, Button, Dropdown } from 'react-bootstrap';
import { useNavigate, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getMenu = () => {
    if (user?.role === 'doctor') {
      return [
        { name: 'Dashboard', path: '/dashboard', icon: 'bi-grid' },
        { name: 'Appointments', path: '/appointments', icon: 'bi-calendar-event' },
        { name: 'Calendar', path: '/calendar', icon: 'bi-calendar3' },
        { name: 'Reports', path: '/reports', icon: 'bi-file-earmark-text' },
      ];
    } else if (user?.role === 'mr') {
      return [
        { name: 'Dashboard', path: '/dashboard', icon: 'bi-grid' },
        { name: 'Book Appointment', path: '/book', icon: 'bi-plus-circle' },
        { name: 'My History', path: '/history', icon: 'bi-clock-history' },
      ];
    } else {
      return [
        { name: 'Dashboard', path: '/dashboard', icon: 'bi-grid' },
        { name: 'User Management', path: '/users', icon: 'bi-people' },
        { name: 'Settings', path: '/settings', icon: 'bi-gear' },
      ];
    }
  };

  return (
    <div className="d-flex min-vh-100 bg-light">
      {/* Sidebar */}
      <div 
        className={`bg-white border-end shadow-sm d-flex flex-column ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}
        style={{ width: sidebarOpen ? '260px' : '0', transition: 'width 0.3s ease', overflow: 'hidden' }}
      >
        <div className="p-4 border-bottom">
          <h4 className="fw-bold text-primary mb-0">MediSync</h4>
        </div>
        <Nav className="flex-column p-3 flex-grow-1">
          {getMenu().map((item, idx) => (
            <NavLink 
              key={idx} 
              to={item.path} 
              className={({ isActive }) => `nav-link d-flex align-items-center mb-2 p-3 rounded ${isActive ? 'bg-primary text-white shadow-sm' : 'text-muted'}`}
            >
              <i className={`bi ${item.icon} me-3 fs-5`}></i>
              <span className="fw-medium">{item.name}</span>
            </NavLink>
          ))}
        </Nav>
        <div className="p-4 border-top">
          <Button variant="outline-danger" className="w-100 rounded-pill" onClick={handleLogout}>
            <i className="bi bi-box-arrow-left me-2"></i>Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 d-flex flex-column">
        {/* Top Navbar */}
        <Navbar bg="white" className="border-bottom px-4 py-3 shadow-sm sticky-top">
          <Button variant="light" className="me-3 d-lg-block" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <i className={`bi ${sidebarOpen ? 'bi-text-left' : 'bi-list'} fs-4`}></i>
          </Button>
          <Navbar.Brand className="fw-bold">
            {user?.role.toUpperCase()} Portal
          </Navbar.Brand>
          <Nav className="ms-auto align-items-center">
            <Button variant="light" className="me-3 position-relative rounded-circle">
              <i className="bi bi-bell fs-5"></i>
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                3
              </span>
            </Button>
            <Dropdown align="end">
              <Dropdown.Toggle variant="light" className="d-flex align-items-center border-0 bg-transparent">
                <div className="text-end me-2 d-none d-sm-block">
                  <div className="fw-bold small">{user?.name}</div>
                  <div className="text-muted smaller" style={{ fontSize: '10px' }}>{user?.email}</div>
                </div>
                <div className="bg-primary rounded-circle text-white p-2" style={{ width: '35px', height: '35px', lineHeight: '18px' }}>
                  {user?.name.charAt(0)}
                </div>
              </Dropdown.Toggle>
              <Dropdown.Menu className="shadow border-0">
                <Dropdown.Item onClick={() => navigate('/profile')}>Profile</Dropdown.Item>
                <Dropdown.Item onClick={() => navigate('/settings')}>Settings</Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item onClick={handleLogout} className="text-danger">Logout</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Nav>
        </Navbar>

        <Container fluid className="p-4 overflow-auto">
          <Outlet />
        </Container>
      </div>
    </div>
  );
};

export default DashboardLayout;
