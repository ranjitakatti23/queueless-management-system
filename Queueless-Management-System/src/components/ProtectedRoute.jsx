import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import DashboardLayout from './DashboardLayout';

// Only logged-in users can see the page. If `role` is given, the role must match.
function ProtectedRoute({ role, children }) {
  const user = useSelector((state) => state.auth.currentUser);

  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />;
  }
  return <DashboardLayout>{children}</DashboardLayout>;
}

export default ProtectedRoute;
