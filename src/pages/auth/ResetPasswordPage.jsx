import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import api from "../../services/api";
import "../../styles/SigninPage.css";

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("The passwords don’t match.");
      return;
    }

    setIsSubmitting(true);

    try {
      await api.post("/auth/reset-password", { token, password });
      setPassword("");
      setConfirmPassword("");
      setIsComplete(true);
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not reset your password. Try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="signin-page">
      <header className="signin-heading">
        <h1>Reset your password</h1>
      </header>

      {!token || isComplete ? (
        <div className="signin-card">
          <p role="status">
            {isComplete
              ? "Password updated. You can now sign in."
              : "Open the full reset link from your Orbit email."}
          </p>
          <Link to="/sign-in">Back to sign in</Link>
        </div>
      ) : (
        <form className="signin-card" onSubmit={handleSubmit}>
          {error && <p className="signin-error" role="alert">{error}</p>}

          <div>
            <label htmlFor="new-password">New password</label>
            <input
              id="new-password"
              type="password"
              autoComplete="new-password"
              aria-describedby="password-hint"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={12}
              required
            />
            <small id="password-hint">Use at least 12 characters.</small>
          </div>

          <div>
            <label htmlFor="confirm-password">Confirm new password</label>
            <input
              id="confirm-password"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving…" : "Reset password"}
          </button>

          <Link to="/sign-in">Back to sign in</Link>
        </form>
      )}
    </main>
  );
}
