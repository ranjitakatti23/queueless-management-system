import { formatToken, getCategory } from '../utils/queueHelpers';

// One queue = one organisation + one counter.
// Props: queue ({orgName, area, category, counter, serving, waiting}), onCallNext (optional)
function QueueCard({ queue, onCallNext }) {
  const category = getCategory(queue.category);
  const Icon = category.icon;

  return (
    <div className="card">
      <p className="muted small"><Icon /> {category.label}</p>
      <h3>{queue.orgName}</h3>
      <p className="muted small">{queue.area} · {queue.counter}</p>
      <p className="muted small">Now serving</p>
      <p className="token-number">{queue.serving ? formatToken(queue.serving) : '—'}</p>
      <p className="muted small">{queue.waiting} waiting · about {category.avgMinutes} min each</p>
      {onCallNext && (
        <button className="btn btn-primary btn-sm gap-top" disabled={queue.waiting === 0} onClick={() => onCallNext(queue)}>
          Call next token
        </button>
      )}
    </div>
  );
}

export default QueueCard;
