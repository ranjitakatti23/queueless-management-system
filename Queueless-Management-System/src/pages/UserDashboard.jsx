import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaTicketAlt, FaHourglassHalf, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import StatCard from '../components/StatCard';
import TokenCard from '../components/TokenCard';
import { cancelToken } from '../redux/queueSlice';
import { CATEGORIES, formatToken, isActive } from '../utils/queueHelpers';

function UserDashboard() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.currentUser);
  const tokens = useSelector((state) => state.queue.tokens);

  const mine = useMemo(() => tokens.filter((t) => t.userId === user.id), [tokens, user.id]);
  const active = useMemo(() => mine.filter(isActive), [mine]);
  const count = (status) => mine.filter((t) => t.status === status).length;

  const handleCancel = (token) => {
    if (window.confirm(`Cancel token ${formatToken(token)}?`)) dispatch(cancelToken(token.id));
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Hello, {user.name}</h1>
          <p className="muted">Here is a summary of your tokens.</p>
        </div>
        <Link to="/directory" className="btn btn-primary">Book a token</Link>
      </div>

      <div className="grid-4">
        <StatCard title="My tokens" value={mine.length} icon={<FaTicketAlt />} color="blue" />
        <StatCard title="Active" value={active.length} icon={<FaHourglassHalf />} color="amber" />
        <StatCard title="Completed" value={count('completed')} icon={<FaCheckCircle />} color="green" />
        <StatCard title="Cancelled" value={count('cancelled')} icon={<FaTimesCircle />} color="red" />
      </div>

      <h2 className="section-heading">Your active tokens</h2>
      {active.length === 0 ? (
        <div className="card empty">
          <p>You have no active tokens.</p>
          <Link to="/directory" className="btn btn-primary btn-sm">Book your first token</Link>
        </div>
      ) : (
        <div className="grid-3">
          {active.map((t) => <TokenCard key={t.id} token={t} onCancel={handleCancel} />)}
        </div>
      )}

      <h2 className="section-heading">Browse the directory</h2>
      <div className="grid-3">
        {CATEGORIES.map((c) => {
          const Icon = c.icon;
          return (
            <Link key={c.id} to={`/directory?type=${c.id}`} className="card select-card">
              <div className="stat-icon blue"><Icon /></div>
              <h3>{c.plural}</h3>
              <p className="muted small">{c.text}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default UserDashboard;
