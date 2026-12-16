import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { bookToken } from '../redux/queueSlice';
import ListingCard from '../components/ListingCard';
import TokenCard from '../components/TokenCard';
import { getCategory, countWaiting, estimateForNewToken, isActive } from '../utils/queueHelpers';
import { getAvailability, getListingById, getListingTitle } from '../utils/directoryData';

// Route: /book/:orgId – details of one organisation, then choose service + counter
function BookToken() {
  const { orgId } = useParams();
  const listing = getListingById(orgId);
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.currentUser);
  const tokens = useSelector((state) => state.queue.tokens);

  const [service, setService] = useState('');
  const [counter, setCounter] = useState('');
  const [error, setError] = useState('');
  const [bookedId, setBookedId] = useState(null);

  // Waiting people at each counter of THIS organisation only
  const counterList = useMemo(
    () => (listing ? listing.counters.map((name) => ({ name, waiting: countWaiting(tokens, listing.id, name) })) : []),
    [tokens, listing]
  );
  const estimate = useMemo(
    () => (listing && counter ? estimateForNewToken(tokens, listing.id, counter, listing.type) : 0),
    [tokens, listing, counter]
  );

  if (!listing) {
    return (
      <div className="card empty">
        <p>We could not find that listing.</p>
        <Link to="/directory" className="btn btn-primary btn-sm">Back to directory</Link>
      </div>
    );
  }

  const category = getCategory(listing.type);
  const availability = getAvailability(listing);
  const bookedToken = tokens.find((t) => t.id === bookedId);

  const handleBook = () => {
    if (!service) return setError(`Please select a ${category.servicesLabel.toLowerCase().replace(/s$/, '')}.`);
    if (!counter) return setError('Please select a counter.');
    const alreadyActive = tokens.some((t) => t.userId === user.id && t.orgId === listing.id && isActive(t));
    if (alreadyActive) return setError('You already have an active token here. Cancel it first to book again.');

    const action = bookToken({
      userId: user.id,
      userName: user.name,
      category: listing.type,
      orgId: listing.id,
      orgName: getListingTitle(listing),
      area: listing.area,
      service,
      counter,
    });
    dispatch(action);
    setBookedId(action.payload.id);
    setError('');
  };

  if (bookedToken) {
    return (
      <div>
        <h1>Token booked</h1>
        <p className="muted">Your token is ready. Check Queue Status for updates.</p>
        <div className="narrow">
          <TokenCard token={bookedToken} />
          <div className="row-actions">
            <Link to="/queue-status" className="btn btn-primary">View queue status</Link>
            <Link to="/my-tokens" className="btn btn-outline">My tokens</Link>
            <Link to={`/directory?type=${listing.type}`} className="btn btn-outline">Back to directory</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Link to={`/directory?type=${listing.type}`} className="link small">← Back to directory</Link>
      <h1 className="gap-top">Book a token</h1>
      <div className="narrow wide"><ListingCard listing={listing} full /></div>

      {availability.tone === 'closed' && (
        <p className="alert">This listing is currently closed ({availability.label}). You can still book a token in this demo.</p>
      )}

      <h2 className="section-heading">1. Select {category.servicesLabel.toLowerCase()}</h2>
      <div className="chips chips-select">
        {listing.services.map((s) => (
          <button key={s} type="button" className={`chip chip-btn ${service === s ? 'selected' : ''}`} onClick={() => { setService(s); setError(''); }}>{s}</button>
        ))}
      </div>

      <h2 className="section-heading">2. Select a counter</h2>
      <div className="grid-4">
        {counterList.map((c) => (
          <button key={c.name} type="button" className={`card select-card ${counter === c.name ? 'selected' : ''}`} onClick={() => { setCounter(c.name); setError(''); }}>
            <h3>{c.name}</h3>
            <p className="muted small">{c.waiting} waiting</p>
          </button>
        ))}
      </div>
      {counter && <p className="notice">Estimated waiting time at {counter}: <strong>{estimate} minutes</strong></p>}

      {error && <p className="alert">{error}</p>}
      <button className="btn btn-primary" onClick={handleBook}>Generate token</button>
    </div>
  );
}

export default BookToken;
