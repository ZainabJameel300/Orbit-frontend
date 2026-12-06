import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { signIn, signUp } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";
import "../../styles/SignupPage.css";

function Signup() {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    passwordConf: "",
  });
  const [submitting, setSubmitting] = useState(false)

  const { fullName, username, email, password, passwordConf } = formData;

  function handleChange(event) {
    setError("");
    setFormData({ ...formData, [event.target.name]: event.target.value });

  }


  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    try {
      await signUp(formData);
    } catch (err) {
      setError(err.response?.data?.message || "Could not create your account.");
      setSubmitting(false);
      return;
    }

    try {
      // Sign in before opening Interests because its API requests require a token.
      const signedInUser = await signIn({ email, password });
      setUser(signedInUser);
      navigate("/interests", { replace: true });
    } catch {
      setError("Your account was created. Please use the sign-in link below.");
      setSubmitting(false);
    }
  }

  function isFormInvalid() {
    return !(username && password && password === passwordConf);
  };

  return (
    <main className="signup-page">
      <header className="signup-heading">
        <h1 id="signup-title">Create Account</h1>
        <p>Start with a few words about yourself</p>
      </header>
      <form className="signup-card" aria-labelledby="signup-title" onSubmit={handleSubmit}>
        {error && <p className="signup-error" role="alert">{error}</p>}
        <div className="signup-name-row">
          <div>
            <label htmlFor="fullName">Full name</label>
            <input
              type="text"
              id="fullName"
              autoComplete="name"
              value={fullName}
              name="fullName"
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              autoComplete="username"
              value={username}
              name="username"
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div>
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            id="email"
            autoComplete="email"
            value={email}
            name="email"
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            autoComplete="new-password"
            value={password}
            name="password"
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="passwordConf">Confirm password</label>
          <input
            type="password"
            id="passwordConf"
            autoComplete="new-password"
            value={passwordConf}
            name="passwordConf"
            onChange={handleChange}
            required
          />
        </div>
        <button className="signup-submit" type="submit" disabled={isFormInvalid() || submitting}>
          {submitting ? "Creating account…" : "Create account"}
        </button>
        <p className="signup-footer">
          Already have an account? <Link to="/sign-in">Sign in</Link>
        </p>
      </form>
    </main>
  );
}
export default Signup;
