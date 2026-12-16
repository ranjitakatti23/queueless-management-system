import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login, clearError } from '../redux/authSlice';
import Navbar from '../components/Navbar';

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentUser, error } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => { dispatch(clearError()); }, [dispatch]);

  // Once Redux has a logged-in user, go to the right dashboard
  useEffect(() => {
    if (currentUser) navigate(currentUser.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
  }, [currentUser, navigate]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email address.';
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters.';
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length === 0) {
      dispatch(login({ email: form.email.trim().toLowerCase(), password: form.password }));
    }
  };

  return (
    <div>
      <Navbar />
      <div className="auth-wrap">
        <form className="card auth-card" onSubmit={handleSubmit} noValidate>
          <h2>Welcome back</h2>
          <p className="muted">Login to book and track your tokens.</p>
          {error && <p className="alert">{error}</p>}

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" value={form.password} onChange={handleChange} placeholder="Your password" />
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          <button type="submit" className="btn btn-primary btn-block">Login</button>
          <p className="small muted center">New here? <Link to="/register" className="link">Create an account</Link></p>
          <div className="demo-box small">
            <strong>Demo accounts</strong>
            <div>User: user@queueless.com / user123</div>
            <div>Admin: admin@queueless.com / admin123</div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
