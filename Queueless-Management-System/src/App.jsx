import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setTokens } from './redux/queueSlice';
import { KEYS } from './utils/localStorage';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import UserDashboard from './pages/UserDashboard';
import Directory from './pages/Directory';
import BookToken from './pages/BookToken';
import MyTokens from './pages/MyTokens';
import QueueStatus from './pages/QueueStatus';
import AdminDashboard from './pages/AdminDashboard';
import ManageQueue from './pages/ManageQueue';
import BookingHistory from './pages/BookingHistory';

function App() {
  const dispatch = useDispatch();

  // Keep two open browser tabs in sync (e.g. admin tab and user tab)
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === KEYS.tokens && e.newValue) {
        dispatch(setTokens(JSON.parse(e.newValue)));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [dispatch]);

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* User routes */}
      <Route path="/dashboard" element={<ProtectedRoute role="user"><UserDashboard /></ProtectedRoute>} />
      <Route path="/directory" element={<ProtectedRoute role="user"><Directory /></ProtectedRoute>} />
      <Route path="/book" element={<Navigate to="/directory" replace />} />
      <Route path="/book/:orgId" element={<ProtectedRoute role="user"><BookToken /></ProtectedRoute>} />
      <Route path="/my-tokens" element={<ProtectedRoute role="user"><MyTokens /></ProtectedRoute>} />
      <Route path="/queue-status" element={<ProtectedRoute role="user"><QueueStatus /></ProtectedRoute>} />

      {/* Admin routes */}
      <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/queue" element={<ProtectedRoute role="admin"><ManageQueue /></ProtectedRoute>} />

      {/* Shared route (users see their own bookings, admin sees all) */}
      <Route path="/history" element={<ProtectedRoute><BookingHistory /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
