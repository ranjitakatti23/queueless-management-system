import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { callNext, cancelToken, completeToken } from '../redux/queueSlice';
import QueueCard from '../components/QueueCard';
import TokenTable from '../components/TokenTable';
import { CATEGORIES, formatToken, getActiveQueues } from '../utils/queueHelpers';

function ManageQueue() {
  const dispatch = useDispatch();
  const tokens = useSelector((state) => state.queue.tokens);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const matches = (t) => {
    const q = search.trim().toLowerCase();
    return (categoryFilter === 'all' || t.category === categoryFilter)
      && (!q || `${t.orgName} ${t.userName} ${t.id}`.toLowerCase().includes(q));
  };

  const queues = useMemo(
    () => getActiveQueues(tokens).filter((q) => matches(q)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tokens, search, categoryFilter]
  );
  const filtered = useMemo(
    () => tokens
      .filter((t) => statusFilter === 'all' || t.status === statusFilter)
      .filter(matches)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tokens, search, statusFilter, categoryFilter]
  );

  const handleCancel = (t) => {
    if (window.confirm(`Cancel token ${formatToken(t)}?`)) dispatch(cancelToken(t.id));
  };

  const renderActions = (t) => (
    <>
      {t.status === 'serving' && <button className="btn btn-success btn-sm" onClick={() => dispatch(completeToken(t.id))}>Complete</button>}
      {(t.status === 'waiting' || t.status === 'serving') && <button className="btn btn-danger btn-sm" onClick={() => handleCancel(t)}>Cancel</button>}
      {(t.status === 'completed' || t.status === 'cancelled') && <span className="muted small">No actions</span>}
    </>
  );

  return (
    <div>
      <h1>Manage queue</h1>
      <p className="muted">Each organisation counter has its own queue. Call the next token, complete or cancel bookings.</p>

      <div className="filters gap-top">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search organisation, name or booking ID" aria-label="Search" className="grow" />
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} aria-label="Filter by category">
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.plural}</option>)}
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} aria-label="Filter by status">
          <option value="all">All statuses</option>
          <option value="waiting">Waiting</option>
          <option value="serving">Serving</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <h2 className="section-heading">Active queues ({queues.length})</h2>
      {queues.length === 0 ? (
        <div className="card empty"><p>No active queues match your filters.</p></div>
      ) : (
        <div className="grid-3">
          {queues.map((q) => <QueueCard key={q.key} queue={q} onCallNext={(x) => dispatch(callNext({ orgId: x.orgId, counter: x.counter }))} />)}
        </div>
      )}

      <h2 className="section-heading">All tokens</h2>
      <div className="card"><TokenTable tokens={filtered} renderActions={renderActions} /></div>
    </div>
  );
}

export default ManageQueue;
