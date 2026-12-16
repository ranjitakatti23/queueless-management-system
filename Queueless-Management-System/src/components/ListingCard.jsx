import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { formatTime, getAvailability, getListingTitle } from '../utils/directoryData';
import { getCategory } from '../utils/queueHelpers';

// Props: listing (object), full (boolean – show every detail and hide the Book button)
function ListingCard({ listing, full = false }) {
  const category = getCategory(listing.type);
  const Icon = category.icon;
  const availability = getAvailability(listing);
  const shownServices = full ? listing.services : listing.services.slice(0, 5);
  const hidden = listing.services.length - shownServices.length;

  return (
    <div className="card listing-card">
      <div className="token-top">
        <div className="listing-title">
          <div className="stat-icon blue"><Icon /></div>
          <div>
            <h3>{listing.name}</h3>
            {listing.branch && <p className="muted small">{listing.branch}</p>}
          </div>
        </div>
        <span className={`badge badge-${availability.tone}`}>{availability.label}</span>
      </div>

      <p className="small"><FaMapMarkerAlt className="muted" /> <strong>{listing.area}</strong> · {listing.city}, {listing.state}</p>
      <p className="muted small">{listing.address}</p>

      <dl className="details">
        <div><dt>Opening time</dt><dd>{formatTime(listing.openTime)}</dd></div>
        <div><dt>Closing time</dt><dd>{formatTime(listing.closeTime)}</dd></div>
        <div><dt>Working days</dt><dd>{listing.daysLabel}</dd></div>
        <div><dt>Counters</dt><dd>{full ? listing.counters.join(', ') : `${listing.counters.length} available`}</dd></div>
      </dl>

      <p className="small muted">{category.servicesLabel}</p>
      <div className="chips">
        {shownServices.map((s) => <span className="chip" key={s}>{s}</span>)}
        {hidden > 0 && <span className="chip chip-more">+{hidden} more</span>}
      </div>

      <div className="listing-foot">
        <span className="demo-tag"><FaClock /> Demo listing – not a real business</span>
        {!full && <Link to={`/book/${listing.id}`} className="btn btn-primary btn-sm" aria-label={`View and book ${getListingTitle(listing)}`}>View & book</Link>}
      </div>
    </div>
  );
}

export default ListingCard;
