import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';
import ListingCard from '../components/ListingCard';
import Pagination from '../components/Pagination';
import { CATEGORIES, getCategory } from '../utils/queueHelpers';
import { LISTINGS_BY_TYPE, getAreas, getServicesFor } from '../utils/directoryData';

const PAGE_SIZE = 10;
const defaultFilters = { search: '', area: 'all', open: 'any', service: 'all', sort: 'asc' };

function Directory() {
  const [params, setParams] = useSearchParams();
  const type = CATEGORIES.some((c) => c.id === params.get('type')) ? params.get('type') : 'hospital';
  const category = getCategory(type);

  const [filters, setFilters] = useState(defaultFilters);
  const [page, setPage] = useState(1);

  const areas = useMemo(() => getAreas(type), [type]);
  const services = useMemo(() => getServicesFor(type), [type]);

  const filtered = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    return LISTINGS_BY_TYPE[type]
      .filter((l) => !q || `${l.name} ${l.branch}`.toLowerCase().includes(q))
      .filter((l) => filters.area === 'all' || l.area === filters.area)
      .filter((l) => filters.open === 'any' || l.openTime <= filters.open) // "HH:MM" strings compare correctly
      .filter((l) => filters.service === 'all' || l.services.includes(filters.service))
      .sort((a, b) => {
        const result = `${a.name} ${a.branch}`.localeCompare(`${b.name} ${b.branch}`);
        return filters.sort === 'asc' ? result : -result;
      });
  }, [type, filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const updateFilter = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
    setPage(1);
  };

  const changeType = (id) => {
    setParams({ type: id });
    setFilters(defaultFilters);
    setPage(1);
  };

  return (
    <div>
      <h1>Service directory</h1>
      <p className="muted">Pick a hospital, bank or service centre, then book a token for a service and counter.</p>
      <p className="notice">All 600 listings are <strong>demo data</strong>. Names, addresses and opening hours are invented and are not verified real businesses.</p>

      <div className="tabs" role="tablist">
        {CATEGORIES.map((c) => {
          const Icon = c.icon;
          return (
            <button key={c.id} role="tab" aria-selected={type === c.id} className={`tab ${type === c.id ? 'active' : ''}`} onClick={() => changeType(c.id)}>
              <Icon /> {c.plural} <span className="tab-count">{LISTINGS_BY_TYPE[c.id].length}</span>
            </button>
          );
        })}
      </div>

      <div className="card filter-bar">
        <div className="search-box">
          <FaSearch className="muted" />
          <input name="search" value={filters.search} onChange={updateFilter} placeholder={`Search ${category.plural.toLowerCase()} by name`} aria-label="Search by name" />
        </div>
        <select name="area" value={filters.area} onChange={updateFilter} aria-label="Filter by area">
          <option value="all">All areas</option>
          {areas.map((a) => <option key={a} value={a}>{a}</option>)}
        </select>
        <select name="open" value={filters.open} onChange={updateFilter} aria-label="Filter by opening time">
          <option value="any">Any opening time</option>
          <option value="08:00">Opens by 8:00 AM</option>
          <option value="09:00">Opens by 9:00 AM</option>
          <option value="10:00">Opens by 10:00 AM</option>
        </select>
        <select name="service" value={filters.service} onChange={updateFilter} aria-label={`Filter by ${category.servicesLabel.toLowerCase()}`}>
          <option value="all">All {category.servicesLabel.toLowerCase()}</option>
          {services.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select name="sort" value={filters.sort} onChange={updateFilter} aria-label="Sort by name">
          <option value="asc">Name A–Z</option>
          <option value="desc">Name Z–A</option>
        </select>
      </div>

      <p className="muted small result-count">
        Showing {filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, filtered.length)} of {filtered.length} {category.plural.toLowerCase()}
      </p>

      {visible.length === 0 ? (
        <div className="card empty">
          <p>No listings match your filters.</p>
          <button className="btn btn-outline btn-sm" onClick={() => { setFilters(defaultFilters); setPage(1); }}>Clear filters</button>
        </div>
      ) : (
        <div className="grid-2 listing-grid">
          {visible.map((l) => <ListingCard key={l.id} listing={l} />)}
        </div>
      )}

      <Pagination page={currentPage} totalPages={totalPages} onChange={setPage} />
    </div>
  );
}

export default Directory;
