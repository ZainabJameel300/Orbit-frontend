
import { useState } from 'react';
import { Link, useNavigate } from "react-router";
import "../../styles/SigninPage.css";
import { signIn } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';

const SignInForm = () => {
  const { setUser } = useAuth()
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }
  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const signedInUser = await signIn(formData);

      setUser(signedInUser);
      navigate('/', { replace: true });
    } catch (err) {
      console.log(`Error: ${err}`)
      setError(err?.response?.data?.message);
    }
  };

  return (
    <main className="signin-page">
      <header className="signin-heading">
        <h1>Welcome back.</h1>
        <p>Your conversations are right where you left them.</p>
      </header>

      <form className="signin-card" onSubmit={handleSubmit}>
        {error && <p className="signin-error" role="alert">{error}</p>}

        <div>
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            autoComplete="current-password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <p className="signin-footer">
          <Link to="/forgot-password">Forgot password?</Link>
        </p>

        <button type="submit">Sign in</button>

        <p className="signin-footer">
          Don’t have an account? <Link to="/sign-up">Sign up</Link>
        </p>
      </form>
    </main>
  );
};

export default SignInForm;

