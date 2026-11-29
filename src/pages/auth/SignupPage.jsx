import { useState } from "react";
import { useNavigate } from "react-router";
import { signUp } from "../../services/authService";
import "../../styles/SignupPage.css";

function Signup() {
  const navigate = useNavigate();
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
    try {
      setSubmitting(true)
      await signUp(formData);
      navigate('/sign-in')
    } catch (err) {
      setError(err.response?.data?.message || "Could not create your account.");
      setSubmitting(false);
    }
  }

  function isFormInvalid() {
    return !(username && password && password === passwordConf);
  };

  return (
    <main className="signup-page">
      <h1>Create Account</h1>
      <p className="error">{error}</p>
      <form className="signup-card" onSubmit={handleSubmit}>
        <div className="signup-name-row">
          <div>
            <label htmlFor="fullName">Full Name:</label>
            <input
              type="text"
              id="fullName"
              value={fullName}
              name="fullName"
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              value={username}
              name="username"
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            name="email"
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            name="password"
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="passwordConf">Confirm Password:</label>
          <input
            type="password"
            id="passwordConf"
            value={passwordConf}
            name="passwordConf"
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <button disabled={isFormInvalid() || submitting}>{submitting ? 'Signing up...' : 'Sign Up'}</button>

        </div>
      </form>
    </main>
  );
}
export default Signup;
