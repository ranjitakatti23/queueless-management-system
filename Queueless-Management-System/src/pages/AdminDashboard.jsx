import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { FaTicketAlt, FaHourglassHalf, FaCheckCircle, FaBullhorn } from 'react-icons/fa';
import StatCard from '../components/StatCard';
import TokenTable from '../components/TokenTable';
import { callNext } from '../redux/queueSlice';
import QueueCard from '../components/QueueCard';
import { CATEGORIES, formatToken, getActiveQueues } from '../utils/queueHelpers';

const STATUSES = ['waiting', 'serving', 'completed', 'cancelled'];

function AdminDashboard() {
  const dispatch = useDispatch();
  const tokens = useSelector((state) => state.queue.tokens);

  const count = (status) => tokens.filter((t) => t.status === status).length;
  const servingList = useMemo(() => tokens.filter((t) => t.status === 'serving'), [tokens]);
  const recent = useMemo(
    () => [...tokens].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5),
    [tokens]
  );
  const queues = useMemo(() => getActiveQueues(tokens), [tokens]);
  const maxCategory = Math.max(1, ...CATEGORIES.map((c) => tokens.filter((t) => t.category === c.id).length));

  return (
    <div>
      <h1>Admin dashboard</h1>
      <p className="muted">Overview of all queues.</p>

      <div className="grid-4">
        <StatCard title="Total tokens" value={tokens.length} icon={<FaTicketAlt />} color="blue" />
        <StatCard title="Waiting tokens" value={count('waiting')} icon={<FaHourglassHalf />} color="amber" />
        <StatCard title="Completed tokens" value={count('completed')} icon={<FaCheckCircle />} color="green" />
        <StatCard
          title="Currently serving"
          value={servingList.length ? `${formatToken(servingList[0])}${servingList.length > 1 ? ` +${servingList.length - 1} more` : ''}` : 'None'}
          icon={<FaBullhorn />}
          color="blue"
        />
      </div>

      <div className="grid-2 gap-top">
        <div className="card">
          <h3>Tokens by status</h3>
          {STATUSES.map((s) => (
            <div className="bar-row" key={s}>
              <span className="bar-label">{s}</span>
              <div className="bar-track"><div className={`bar-fill fill-${s}`} style={{ width: `${tokens.length ? (count(s) / tokens.length) * 100 : 0}%` }} /></div>
              <span className="bar-value">{count(s)}</span>
            </div>
          ))}
        </div>
        <div className="card">
          <h3>Tokens by service</h3>
          {CATEGORIES.map((c) => {
            const total = tokens.filter((t) => t.category === c.id).length;
            return (
              <div className="bar-row" key={c.id}>
                <span className="bar-label">{c.plural}</span>
                <div className="bar-track"><div className="bar-fill fill-serving" style={{ width: `${(total / maxCategory) * 100}%` }} /></div>
                <span className="bar-value">{total}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="page-head section-heading">
        <h2>Queue control ({queues.length} active)</h2>
        <Link to="/admin/queue" className="btn btn-outline btn-sm">Manage all queues</Link>
      </div>
      {queues.length === 0 ? (
        <div className="card empty"><p>No active queues right now.</p></div>
      ) : (
        <div className="grid-3">
          {queues.slice(0, 6).map((q) => <QueueCard key={q.key} queue={q} onCallNext={(x) => dispatch(callNext({ orgId: x.orgId, counter: x.counter }))} />)}
        </div>
      )}

      <h2 className="section-heading">Recent bookings</h2>
      <div className="card"><TokenTable tokens={recent} /></div>
    </div>
  );
}

export default AdminDashboard;
