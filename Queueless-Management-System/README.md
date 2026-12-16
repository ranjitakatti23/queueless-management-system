# QueueLess – Digital Queue Management System

Frontend-only React project (React, React Router, Redux Toolkit, LocalStorage, Vite).

## Run
```
npm install
npm run dev
```
Open the URL shown in the terminal (usually http://localhost:5173).

## Demo logins (stored in LocalStorage – demo only, not secure)
- User:  user@queueless.com / user123
- Admin: admin@queueless.com / admin123

## Structure
- `redux/` – `authSlice` (users, login), `queueSlice` (tokens, book/call next/complete/cancel), `store` (saves to LocalStorage)
- `utils/` – LocalStorage helpers; `queueHelpers` (categories, counters, wait-time logic, sample data)
- `components/` – Navbar, Sidebar, DashboardLayout, ProtectedRoute, StatCard, TokenCard, TokenTable
- `pages/` – the 10 pages

## Service directory (demo data)
- 600 generated demo listings: 200 hospitals, 200 banks, 200 service centres (`utils/directoryData.js`).
- They are sample data only, not real businesses, addresses or opening hours.
- Directory page: tabs, search, area / opening time / service filters, name sort, 10 per page.
- Booking: Directory -> View & book -> pick service + counter -> token saved with organisation, area, service and counter.
- Every organisation + counter pair is its own queue (tokens are never mixed between them).
- Tokens now use the LocalStorage key `queueless_tokens_v2`; older saved tokens are ignored and sample data is reloaded.

## Token flow
waiting → serving → completed (or cancelled at any time before completion)
Wait time = people ahead + 1, times the average minutes per person of that service.

Reset sample data: DevTools → Application → Local Storage → clear, then refresh.
