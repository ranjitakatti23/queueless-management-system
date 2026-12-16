import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import TokenCard from '../components/TokenCard';
import { cancelToken } from '../redux/queueSlice';
import { formatToken, isActive } from '../utils/queueHelpers';

function MyTokens() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.currentUser);
  const tokens = useSelector((state) => state.queue.tokens);

  const active = useMemo(() => tokens.filter((t) => t.userId === user.id && isActive(t)), [tokens, user.id]);

  const handleCancel = (token) => {
    if (window.confirm(`Cancel token ${formatToken(token)}?`)) dispatch(cancelToken(token.id));
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>My tokens</h1>
          <p className="muted">Your waiting and currently served tokens.</p>
        </div>
        <Link to="/history" className="btn btn-outline">Past tokens</Link>
      </div>

      {active.length === 0 ? (
        <div className="card empty">
          <p>No active tokens right now.</p>
          <Link to="/directory" className="btn btn-primary btn-sm">Book a token</Link>
        </div>
      ) : (
        <div className="grid-3">
          {active.map((t) => <TokenCard key={t.id} token={t} onCancel={handleCancel} />)}
        </div>
      )}
    </div>
  );
}

export default MyTokens;
