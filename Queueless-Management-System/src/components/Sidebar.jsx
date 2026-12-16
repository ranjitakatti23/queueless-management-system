import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  FaRegClock, FaTachometerAlt, FaSearch, FaTicketAlt, FaDesktop, FaHistory, FaTasks,
} from 'react-icons/fa';

const userLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: <FaTachometerAlt /> },
  { to: '/directory', label: 'Service Directory', icon: <FaSearch /> },
  { to: '/my-tokens', label: 'My Tokens', icon: <FaTicketAlt /> },
  { to: '/queue-status', label: 'Queue Status', icon: <FaDesktop /> },
  { to: '/history', label: 'Booking History', icon: <FaHistory /> },
];

const adminLinks = [
  { to: '/admin', label: 'Admin Dashboard', icon: <FaTachometerAlt /> },
  { to: '/admin/queue', label: 'Manage Queue', icon: <FaTasks /> },
  { to: '/history', label: 'All Bookings', icon: <FaHistory /> },
];

// Props: isOpen (mobile drawer state), onClose
function Sidebar({ isOpen, onClose }) {
  const user = useSelector((state) => state.auth.currentUser);
  const links = user.role === 'admin' ? adminLinks : userLinks;

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-brand"><FaRegClock /> QueueLess</div>
      <nav>
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end onClick={onClose}
            className={({ isActive }) => `side-link ${isActive ? 'active' : ''}`}>
            {link.icon} <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
