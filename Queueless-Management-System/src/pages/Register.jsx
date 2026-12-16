import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { register, clearError } from '../redux/authSlice';
import Navbar from '../components/Navbar';

function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentUser, error } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => { dispatch(clearError()); }, [dispatch]);

  useEffect(() => {
    if (currentUser) navigate(currentUser.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
  }, [currentUser, navigate]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 3) e.name = 'Name must be at least 3 characters.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email address.';
    if (!/^\d{10}$/.test(form.phone)) e.phone = 'Phone number must be exactly 10 digits.';
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters.';
    if (form.confirm !== form.password) e.confirm = 'Passwords do not match.';
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length === 0) {
      dispatch(register({
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone,
        password: form.password,
      }));
    }
  };

  const fields = [
    { name: 'name', label: 'Full name', type: 'text', placeholder: 'Your name' },
    { name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
    { name: 'phone', label: 'Phone number', type: 'tel', placeholder: '10-digit mobile number' },
    { name: 'password', label: 'Password', type: 'password', placeholder: 'At least 6 characters' },
    { name: 'confirm', label: 'Confirm password', type: 'password', placeholder: 'Re-enter password' },
  ];

  return (
    <div>
      <Navbar />
      <div className="auth-wrap">
        <form className="card auth-card" onSubmit={handleSubmit} noValidate>
          <h2>Create your account</h2>
          <p className="muted">It takes less than a minute.</p>
          {error && <p className="alert">{error}</p>}

          {fields.map((f) => (
            <div className="form-group" key={f.name}>
              <label htmlFor={f.name}>{f.label}</label>
              <input id={f.name} name={f.name} type={f.type} value={form[f.name]} onChange={handleChange} placeholder={f.placeholder} />
              {errors[f.name] && <span className="field-error">{errors[f.name]}</span>}
            </div>
          ))}

          <button type="submit" className="btn btn-primary btn-block">Register</button>
          <p className="small muted center">Already registered? <Link to="/login" className="link">Login</Link></p>
        </form>
      </div>
    </div>
  );
}

export default Register;
