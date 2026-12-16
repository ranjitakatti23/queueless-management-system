import { formatDate, formatToken, getCategory } from '../utils/queueHelpers';
import { StatusBadge } from './TokenCard';

// Props: tokens (array), renderActions (optional function returning buttons for a row)
function TokenTable({ tokens, renderActions }) {
  if (tokens.length === 0) return <p className="empty">No tokens found.</p>;

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Token</th><th>Name</th><th>Organisation</th><th>Service</th><th>Counter</th><th>Booked</th><th>Status</th>
            {renderActions && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {tokens.map((t) => (
            <tr key={t.id}>
              <td><strong>{formatToken(t)}</strong><div className="muted small">{t.id}</div></td>
              <td>{t.userName}</td>
              <td><strong>{t.orgName}</strong><div className="muted small">{t.area} · {getCategory(t.category).label}</div></td>
              <td>{t.service}</td>
              <td>{t.counter}</td>
              <td>{formatDate(t.createdAt)}</td>
              <td><StatusBadge status={t.status} /></td>
              {renderActions && <td><div className="row-actions">{renderActions(t)}</div></td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TokenTable;
