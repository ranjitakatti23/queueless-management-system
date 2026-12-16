import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaBars, FaRegClock } from 'react-icons/fa';
import { logout } from '../redux/authSlice';

// Top bar. Props: onMenuClick (only passed inside the dashboard layout)
function Navbar({ onMenuClick }) {
  const user = useSelector((state) => state.auth.currentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        {onMenuClick && (
          <button className="icon-btn menu-btn" onClick={onMenuClick} aria-label="Open menu">
            <FaBars />
          </button>
        )}
        <Link to="/" className="brand"><FaRegClock /> QueueLess</Link>
      </div>
      <div className="navbar-right">
        {user ? (
          <>
            <Link className="nav-link" to={user.role === 'admin' ? '/admin' : '/dashboard'}>Dashboard</Link>
            <span className="nav-user">{user.name} <span className="role-tag">{user.role}</span></span>
            <button className="btn btn-outline btn-sm" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link className="btn btn-outline btn-sm" to="/login">Login</Link>
            <Link className="btn btn-primary btn-sm" to="/register">Register</Link>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;
