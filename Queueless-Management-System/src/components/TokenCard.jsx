import { useSelector } from 'react-redux';
import { formatDate, formatToken, getCategory, getQueueInfo, getServing } from '../utils/queueHelpers';

export function StatusBadge({ status }) {
  return <span className={`badge badge-${status}`}>{status}</span>;
}

// Props: token (object), onCancel (optional function – shows Cancel button)
function TokenCard({ token, onCancel }) {
  const tokens = useSelector((state) => state.queue.tokens);
  const category = getCategory(token.category);
  const { position, waitMinutes } = getQueueInfo(tokens, token);
  const serving = getServing(tokens, token.orgId, token.counter);
  const Icon = category.icon;

  return (
    <div className="card token-card">
      <div className="token-top">
        <div>
          <p className="muted small"><Icon /> {category.label}</p>
          <p className="token-number">{formatToken(token)}</p>
          <p><strong>{token.orgName}</strong></p>
        </div>
        <StatusBadge status={token.status} />
      </div>

      <dl className="details">
        <div><dt>Area</dt><dd>{token.area}</dd></div>
        <div><dt>Service</dt><dd>{token.service}</dd></div>
        <div><dt>Counter</dt><dd>{token.counter}</dd></div>
        <div><dt>Booked</dt><dd>{formatDate(token.createdAt)}</dd></div>
        <div><dt>Booking ID</dt><dd>{token.id}</dd></div>
        <div><dt>Now serving</dt><dd>{serving ? formatToken(serving) : 'None yet'}</dd></div>
        {token.status === 'waiting' && (
          <>
            <div><dt>Your position</dt><dd>{position}</dd></div>
            <div><dt>Estimated wait</dt><dd>{waitMinutes} min</dd></div>
          </>
        )}
      </dl>

      {token.status === 'serving' && <p className="notice">It is your turn. Please go to {token.counter}.</p>}
      {onCancel && (token.status === 'waiting' || token.status === 'serving') && (
        <button className="btn btn-danger btn-sm" onClick={() => onCancel(token)}>Cancel token</button>
      )}
    </div>
  );
}

export default TokenCard;
