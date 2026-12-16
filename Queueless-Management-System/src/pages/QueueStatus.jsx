import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FaBullhorn } from 'react-icons/fa';
import QueueCard from '../components/QueueCard';
import { formatToken, getActiveQueues, getQueueInfo, getServing, isActive } from '../utils/queueHelpers';

function QueueStatus() {
  const user = useSelector((state) => state.auth.currentUser);
  const tokens = useSelector((state) => state.queue.tokens);

  const mine = useMemo(() => tokens.filter((t) => t.userId === user.id && isActive(t)), [tokens, user.id]);
  const queues = useMemo(() => getActiveQueues(tokens), [tokens]);

  return (
    <div>
      <h1>Queue status</h1>
      <p className="muted">Every organisation and counter has its own queue. This updates when the admin calls the next token.</p>

      <h2 className="section-heading">Your place in line</h2>
      {mine.length === 0 ? (
        <div className="card empty">
          <p>You have no active tokens. Book one to see your position here.</p>
          <Link to="/directory" className="btn btn-primary btn-sm">Browse directory</Link>
        </div>
      ) : (
        <div className="card">
          {mine.map((t) => {
            const { position, waitMinutes } = getQueueInfo(tokens, t);
            const serving = getServing(tokens, t.orgId, t.counter);
            return (
              <div key={t.id} className="line-row">
                <div>
                  <strong>{formatToken(t)}</strong> · {t.orgName}
                  <div className="muted small">{t.area} · {t.service} · {t.counter}</div>
                </div>
                <div>
                  {t.status === 'serving' ? (
                    <span className="notice-inline"><FaBullhorn /> It is your turn</span>
                  ) : (
                    <span>Now serving {serving ? formatToken(serving) : '—'} · Position {position} · about {waitMinutes} min</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <h2 className="section-heading">Live queues ({queues.length})</h2>
      {queues.length === 0 ? (
        <div className="card empty"><p>No queues are active right now.</p></div>
      ) : (
        <div className="grid-3">
          {queues.slice(0, 12).map((q) => <QueueCard key={q.key} queue={q} />)}
        </div>
      )}
    </div>
  );
}

export default QueueStatus;
