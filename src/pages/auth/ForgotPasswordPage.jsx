import { useState } from "react";
import { Link } from "react-router";
import api from "../../services/api";
import "../../styles/SigninPage.css";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await api.post("/auth/forgot-password", { email: email.trim() });
      setIsComplete(true);
    } catch (err) {
      setError(
        err.response?.status === 429
          ? "Too many requests. Please try again later."
          : "Could not request a reset link. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="signin-page">
      <header className="signin-heading">
        <h1>Forgot your password?</h1>
      </header>

      {isComplete ? (
        <div className="signin-card">
          <p role="status">If an account exists, we’ll email you a reset link.</p>
          <Link to="/sign-in">Back to sign in</Link>
        </div>
      ) : (
        <form className="signin-card" onSubmit={handleSubmit}>
          {error && <p className="signin-error" role="alert">{error}</p>}

          <div>
            <label htmlFor="reset-email">Email address</label>
            <input
              id="reset-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending…" : "Send reset link"}
          </button>

          <Link to="/sign-in">Back to sign in</Link>
        </form>
      )}
    </main>
  );
}
