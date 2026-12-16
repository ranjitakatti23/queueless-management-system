// ---------------------------------------------------------------------------
// DEMO DATA ONLY. Every listing below is generated sample data for this demo.
// Names, addresses, opening hours and services are invented and do NOT describe
// real hospitals, banks or service centres.
// ---------------------------------------------------------------------------

const AREAS = [
  { area: 'Indiranagar', city: 'Bengaluru', state: 'Karnataka', pin: '560038' },
  { area: 'Koramangala', city: 'Bengaluru', state: 'Karnataka', pin: '560034' },
  { area: 'Jayanagar', city: 'Bengaluru', state: 'Karnataka', pin: '560011' },
  { area: 'Whitefield', city: 'Bengaluru', state: 'Karnataka', pin: '560066' },
  { area: 'Malleshwaram', city: 'Bengaluru', state: 'Karnataka', pin: '560003' },
  { area: 'HSR Layout', city: 'Bengaluru', state: 'Karnataka', pin: '560102' },
  { area: 'Yelahanka', city: 'Bengaluru', state: 'Karnataka', pin: '560064' },
  { area: 'Rajajinagar', city: 'Bengaluru', state: 'Karnataka', pin: '560010' },
  { area: 'BTM Layout', city: 'Bengaluru', state: 'Karnataka', pin: '560076' },
  { area: 'Electronic City', city: 'Bengaluru', state: 'Karnataka', pin: '560100' },
  { area: 'Banjara Hills', city: 'Hyderabad', state: 'Telangana', pin: '500034' },
  { area: 'Madhapur', city: 'Hyderabad', state: 'Telangana', pin: '500081' },
  { area: 'Secunderabad', city: 'Hyderabad', state: 'Telangana', pin: '500003' },
  { area: 'Kukatpally', city: 'Hyderabad', state: 'Telangana', pin: '500072' },
  { area: 'Gachibowli', city: 'Hyderabad', state: 'Telangana', pin: '500032' },
  { area: 'Begumpet', city: 'Hyderabad', state: 'Telangana', pin: '500016' },
  { area: 'T. Nagar', city: 'Chennai', state: 'Tamil Nadu', pin: '600017' },
  { area: 'Adyar', city: 'Chennai', state: 'Tamil Nadu', pin: '600020' },
  { area: 'Anna Nagar', city: 'Chennai', state: 'Tamil Nadu', pin: '600040' },
  { area: 'Velachery', city: 'Chennai', state: 'Tamil Nadu', pin: '600042' },
  { area: 'Mylapore', city: 'Chennai', state: 'Tamil Nadu', pin: '600004' },
  { area: 'Tambaram', city: 'Chennai', state: 'Tamil Nadu', pin: '600045' },
  { area: 'Vijayanagar', city: 'Mysuru', state: 'Karnataka', pin: '570017' },
  { area: 'Kuvempunagar', city: 'Mysuru', state: 'Karnataka', pin: '570023' },
];

const STREETS = ['Main Road', 'MG Road', 'Station Road', 'Temple Street', 'Park Avenue', '1st Cross Road', 'Lake View Road', 'Market Street', 'Ring Road', 'Church Street'];

const MON_SAT = [1, 2, 3, 4, 5, 6];
const MON_FRI = [1, 2, 3, 4, 5];
const ALL_DAYS = [0, 1, 2, 3, 4, 5, 6];

const CONFIG = {
  hospital: {
    idPrefix: 'hos',
    prefixes: ['Sunrise', 'Lakeview', 'Greenfield', 'Riverside', 'Hillcrest', 'Maple', 'Silverline', 'Evergreen', 'Bluebell', 'Harmony', 'Orchid', 'Pinecrest', 'Sapphire', 'Meadow', 'Crescent', 'Willow', 'Horizon', 'Lotus', 'Coral', 'Cedar', 'Aurora', 'Juniper', 'Opal', 'Zenith', 'Amber'],
    suffixes: ['General Hospital', 'Care Hospital', 'Multispeciality Hospital', 'Medical Centre', 'Community Hospital', 'Health Institute', 'Family Hospital', 'Specialty Hospital'],
    base: ['OPD', 'General Medicine'],
    pool: ['Dental', 'Cardiology', 'Pediatrics', 'Orthopedics', 'Dermatology', 'ENT', 'Gynaecology', 'Radiology'],
    counterPool: ['Registration Desk', 'OPD Counter', 'Specialist Desk', 'Pharmacy Counter', 'Billing Counter'],
    schedules: [
      { open: '08:00', close: '20:00', label: 'Mon–Sat', days: MON_SAT },
      { open: '09:00', close: '17:00', label: 'Mon–Fri', days: MON_FRI },
      { open: '00:00', close: '23:59', label: 'Mon–Sun (24 hours)', days: ALL_DAYS },
      { open: '07:30', close: '21:00', label: 'Mon–Sun', days: ALL_DAYS },
    ],
  },
  bank: {
    idPrefix: 'bank',
    brands: ['Unity Bank', 'Metro Savings Bank', 'Heritage Bank', 'Prime Trust Bank', 'Civic Cooperative Bank', 'Sterling Bank', 'Ardent Bank', 'Northstar Bank', 'Lakeshore Bank', 'Pioneer Bank', 'Evergreen Bank', 'Crestview Bank', 'Summit Bank', 'Anchor Bank', 'Beacon Bank', 'Granite Bank', 'Harbor Bank', 'Orion Bank', 'Redwood Bank', 'Vertex Bank'],
    base: ['Cash Deposit', 'Cash Withdrawal'],
    pool: ['Account Opening', 'Passbook Update', 'Loan Enquiry', 'Demand Draft', 'Locker Services'],
    counterPool: ['Teller Counter 1', 'Teller Counter 2', 'Accounts Desk', 'Loans Desk', 'Passbook Counter'],
    schedules: [
      { open: '10:00', close: '16:00', label: 'Mon–Fri', days: MON_FRI },
      { open: '09:30', close: '15:30', label: 'Mon–Sat', days: MON_SAT },
      { open: '10:00', close: '17:00', label: 'Mon–Fri', days: MON_FRI },
    ],
  },
  service: {
    idPrefix: 'svc',
    prefixes: ['CityConnect', 'QuickServe', 'EasyDesk', 'UrbanHelp', 'Nexus', 'BrightPath', 'SwiftLine', 'ClearPoint', 'TrueLine', 'OneStop', 'Citizen', 'Neighbourhood', 'Metro', 'Prime', 'Bluebird', 'Sparrow', 'Compass', 'Keystone', 'Lighthouse', 'Milestone', 'Trident', 'Unity', 'Vista', 'Wayfinder', 'Yonder'],
    suffixes: ['Service Centre', 'Seva Kendra', 'Help Centre', 'Facilitation Centre', 'Customer Hub', 'Service Point', 'Citizen Centre', 'Support Centre'],
    base: ['Customer Support'],
    pool: ['Document Services', 'Bill Payment', 'Application Assistance', 'Photo & Printing', 'Certificate Collection'],
    counterPool: ['Help Desk', 'Counter A', 'Counter B', 'Billing Counter', 'Document Desk'],
    schedules: [
      { open: '09:00', close: '18:00', label: 'Mon–Sat', days: MON_SAT },
      { open: '10:00', close: '19:00', label: 'Mon–Sun', days: ALL_DAYS },
      { open: '08:30', close: '17:30', label: 'Mon–Fri', days: MON_FRI },
    ],
  },
};

// Small seeded random generator so the same 600 listings appear on every load
const makeRng = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const shuffle = (rand, list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const buildListing = (type, i) => {
  const cfg = CONFIG[type];
  const rand = makeRng(i * 97 + type.length * 1013);
  let name;
  let branch = '';
  let place;

  if (type === 'bank') {
    const b = i % 20;
    const k = Math.floor(i / 20);
    place = AREAS[(k * 5 + b) % AREAS.length]; // unique bank + area pair
    name = cfg.brands[b];
    branch = `${place.area} Branch`;
  } else {
    place = AREAS[(i * 7 + Math.floor(i / 25)) % AREAS.length];
    name = `${cfg.prefixes[i % 25]} ${cfg.suffixes[Math.floor(i / 25)]}`;
  }

  const extras = shuffle(rand, cfg.pool).slice(0, 3 + Math.floor(rand() * (cfg.pool.length - 2)));
  const schedule = cfg.schedules[Math.floor(rand() * cfg.schedules.length)];
  const counterCount = 3 + Math.floor(rand() * 3);
  const street = STREETS[Math.floor(rand() * STREETS.length)];
  const doorNo = 10 + Math.floor(rand() * 190);

  return {
    id: `${cfg.idPrefix}-${String(i + 1).padStart(3, '0')}`,
    type,
    name,
    branch,
    area: place.area,
    city: place.city,
    state: place.state,
    address: `${doorNo}, ${street}, ${place.area}, ${place.city}, ${place.state} – ${place.pin}`,
    openTime: schedule.open,
    closeTime: schedule.close,
    daysLabel: schedule.label,
    days: schedule.days,
    services: [...cfg.base, ...extras],
    counters: cfg.counterPool.slice(0, counterCount),
    demo: true,
  };
};

const build = (type) => Array.from({ length: 200 }, (_, i) => buildListing(type, i));

// 200 listings per category = 600 total
export const LISTINGS_BY_TYPE = {
  hospital: build('hospital'),
  bank: build('bank'),
  service: build('service'),
};

const byId = new Map(Object.values(LISTINGS_BY_TYPE).flat().map((l) => [l.id, l]));

export const getListingById = (id) => byId.get(id);

export const getListingTitle = (l) => (l.branch ? `${l.name} – ${l.branch}` : l.name);

export const getAreas = (type) => [...new Set(LISTINGS_BY_TYPE[type].map((l) => l.area))].sort();

export const getServicesFor = (type) => [...new Set(LISTINGS_BY_TYPE[type].flatMap((l) => l.services))].sort();

export const formatTime = (t) => {
  const [h, m] = t.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
};

const toMinutes = (t) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

// Current availability based on the listing's (demo) working days and hours
export const getAvailability = (l, now = new Date()) => {
  if (!l.days.includes(now.getDay())) return { label: 'Closed today', tone: 'closed' };
  const mins = now.getHours() * 60 + now.getMinutes();
  if (mins < toMinutes(l.openTime)) return { label: `Opens at ${formatTime(l.openTime)}`, tone: 'closed' };
  if (mins >= toMinutes(l.closeTime)) return { label: 'Closed now', tone: 'closed' };
  if (toMinutes(l.closeTime) - mins <= 60) return { label: 'Closing soon', tone: 'busy' };
  return { label: 'Open now', tone: 'open' };
};
