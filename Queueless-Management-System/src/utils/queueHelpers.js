import { FaHospital, FaUniversity, FaTools } from 'react-icons/fa';
import { getListingById, getListingTitle } from './directoryData';

// Service categories. avgMinutes = average time to serve one person.
export const CATEGORIES = [
  { id: 'hospital', label: 'Hospital', plural: 'Hospitals', servicesLabel: 'Departments', prefix: 'H', avgMinutes: 10, icon: FaHospital, text: 'OPD, general medicine, dental, cardiology and more.' },
  { id: 'bank', label: 'Bank', plural: 'Banks', servicesLabel: 'Banking services', prefix: 'B', avgMinutes: 5, icon: FaUniversity, text: 'Deposits, withdrawals, accounts and loan enquiries.' },
  { id: 'service', label: 'Service Centre', plural: 'Service Centres', servicesLabel: 'Services', prefix: 'S', avgMinutes: 8, icon: FaTools, text: 'Documents, bill payment, applications and support.' },
];

export const getCategory = (id) => CATEGORIES.find((c) => c.id === id);

// e.g. "H-105"
export const formatToken = (token) => `${getCategory(token.category).prefix}-${token.tokenNumber}`;

export const formatDate = (iso) =>
  new Date(iso).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });

export const isActive = (token) => token.status === 'waiting' || token.status === 'serving';

// ---- Queues: every organisation + counter pair has its own separate queue ----
const inQueue = (t, orgId, counter) => t.orgId === orgId && t.counter === counter;

const waitingIn = (tokens, orgId, counter) =>
  tokens
    .filter((t) => inQueue(t, orgId, counter) && t.status === 'waiting')
    .sort((a, b) => a.tokenNumber - b.tokenNumber);

export const countWaiting = (tokens, orgId, counter) => waitingIn(tokens, orgId, counter).length;

export const getServing = (tokens, orgId, counter) =>
  tokens.find((t) => inQueue(t, orgId, counter) && t.status === 'serving');

// Position in line and estimated wait for an existing token
export const getQueueInfo = (tokens, token) => {
  const index = waitingIn(tokens, token.orgId, token.counter).findIndex((t) => t.id === token.id);
  if (index === -1) return { position: null, waitMinutes: 0 };
  return { position: index + 1, waitMinutes: (index + 1) * getCategory(token.category).avgMinutes };
};

// Estimated wait if someone books a new token in this queue right now
export const estimateForNewToken = (tokens, orgId, counter, categoryId) =>
  (countWaiting(tokens, orgId, counter) + 1) * getCategory(categoryId).avgMinutes;

// All queues that currently have a waiting or serving token
export const getActiveQueues = (tokens) => {
  const map = new Map();
  tokens.filter(isActive).forEach((t) => {
    const key = `${t.orgId}|${t.counter}`;
    if (!map.has(key)) {
      map.set(key, { key, orgId: t.orgId, orgName: t.orgName, area: t.area, category: t.category, counter: t.counter });
    }
  });
  return [...map.values()]
    .map((q) => ({ ...q, serving: getServing(tokens, q.orgId, q.counter), waiting: countWaiting(tokens, q.orgId, q.counter) }))
    .sort((a, b) => a.orgName.localeCompare(b.orgName) || a.counter.localeCompare(b.counter));
};

// Sample data so dashboards are not empty on first load (uses demo listings)
export const buildSampleTokens = () => {
  const mk = (id, orgId, counterIdx, tokenNumber, userName, serviceIdx, status, minsAgo, userId) => {
    const org = getListingById(orgId);
    return {
      id: `TKN-${id}`,
      category: org.type,
      orgId,
      orgName: getListingTitle(org),
      area: org.area,
      service: org.services[serviceIdx % org.services.length],
      counter: org.counters[counterIdx],
      tokenNumber,
      userName,
      userId,
      status,
      createdAt: new Date(Date.now() - minsAgo * 60000).toISOString(),
    };
  };
  return [
    mk('A1B2C3', 'hos-001', 0, 101, 'Ravi Kumar', 0, 'completed', 180, 's1'),
    mk('G7H8J9', 'hos-001', 0, 102, 'Anita Rao', 1, 'serving', 60, 's2'),
    mk('N4P5Q6', 'hos-001', 0, 103, 'Demo User', 0, 'waiting', 30, 'u-demo'),
    mk('K1L2M3', 'hos-001', 0, 104, 'Suresh Patil', 2, 'waiting', 25, 's3'),
    mk('D4E5F6', 'hos-001', 1, 101, 'Demo User', 3, 'completed', 150, 'u-demo'),
    mk('P2Q3R4', 'hos-002', 0, 101, 'Meena Joshi', 0, 'waiting', 20, 's4'),
    mk('U1V2W3', 'bank-001', 0, 101, 'Arjun Nair', 0, 'serving', 40, 's5'),
    mk('X4Y5Z6', 'bank-001', 0, 102, 'Kavya Shetty', 1, 'waiting', 25, 's6'),
    mk('B7C8D9', 'bank-001', 0, 103, 'Imran Khan', 0, 'cancelled', 20, 's7'),
    mk('R7S8T9', 'bank-002', 1, 101, 'Demo User', 1, 'waiting', 12, 'u-demo'),
    mk('E1F2G3', 'svc-001', 0, 101, 'Divya Hegde', 0, 'completed', 90, 's8'),
    mk('L7M8N9', 'svc-001', 0, 102, 'Rahul Gowda', 1, 'waiting', 15, 's9'),
    mk('H4J5K6', 'svc-002', 0, 101, 'Demo User', 0, 'cancelled', 70, 'u-demo'),
  ];
};
