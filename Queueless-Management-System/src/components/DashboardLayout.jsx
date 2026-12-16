import { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

// Sidebar + top navbar + page content. Wraps every logged-in page.
function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {sidebarOpen && <div className="overlay" onClick={() => setSidebarOpen(false)} />}
      <div className="main-area">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="page">{children}</main>
      </div>
    </div>
  );
}

export default DashboardLayout;
