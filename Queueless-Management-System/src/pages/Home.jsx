import { Link } from 'react-router-dom';
import { FaTicketAlt, FaRegClock, FaDesktop, FaTimesCircle } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import { CATEGORIES } from '../utils/queueHelpers';

const features = [
  { icon: <FaTicketAlt />, title: 'Book a token online', text: 'Pick a service and counter, and get your token in seconds.' },
  { icon: <FaDesktop />, title: 'Track the live queue', text: 'See the token being served and your position in line.' },
  { icon: <FaRegClock />, title: 'Know your waiting time', text: 'Get an estimated wait so you can arrive at the right moment.' },
  { icon: <FaTimesCircle />, title: 'Cancel anytime', text: 'Plans changed? Cancel your token and free the slot for others.' },
];

function Home() {
  return (
    <div>
      <Navbar />
      <section className="hero">
        <div className="hero-inner">
          <h1>Skip the line. Keep your time.</h1>
          <p>QueueLess lets you book a token for hospitals, banks and service centres, then follow your turn from anywhere.</p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-white">Get your token</Link>
            <Link to="/login" className="btn btn-ghost">Login</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Everything you need to wait smarter</h2>
        <div className="grid-4">
          {features.map((f) => (
            <div key={f.title} className="card feature">
              <div className="stat-icon blue">{f.icon}</div>
              <h3>{f.title}</h3>
              <p className="muted">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <h2 className="section-title">Services you can book</h2>
        <div className="grid-3">
          {CATEGORIES.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.id} className="card feature">
                <div className="stat-icon blue"><Icon /></div>
                <h3>{c.plural}</h3>
                <p className="muted">{c.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">How it works</h2>
        <div className="grid-3">
          <div className="card feature"><h3>1. Create an account</h3><p className="muted">Register with your name, email and phone number.</p></div>
          <div className="card feature"><h3>2. Book a token</h3><p className="muted">Choose a service and counter. Your token number is generated automatically.</p></div>
          <div className="card feature"><h3>3. Arrive on time</h3><p className="muted">Watch the queue status and go to the counter when it is your turn.</p></div>
        </div>
      </section>

      <footer className="footer">QueueLess – frontend demo project built with React, Redux Toolkit and LocalStorage.</footer>
    </div>
  );
}

export default Home;
