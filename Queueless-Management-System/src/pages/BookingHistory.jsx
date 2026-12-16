import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import TokenTable from '../components/TokenTable';

// Users see their own bookings; the admin sees every booking.
function BookingHistory() {
  const user = useSelector((state) => state.auth.currentUser);
  const tokens = useSelector((state) => state.queue.tokens);
  const [statusFilter, setStatusFilter] = useState('all');

  const visible = useMemo(() => {
    const base = user.role === 'admin' ? tokens : tokens.filter((t) => t.userId === user.id);
    return base
      .filter((t) => statusFilter === 'all' || t.status === statusFilter)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [tokens, user, statusFilter]);

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>{user.role === 'admin' ? 'All bookings' : 'Booking history'}</h1>
          <p className="muted">{visible.length} token(s) shown.</p>
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} aria-label="Filter by status">
          <option value="all">All statuses</option>
          <option value="waiting">Waiting</option>
          <option value="serving">Serving</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>
      <div className="card"><TokenTable tokens={visible} /></div>
    </div>
  );
}

export default BookingHistory;
