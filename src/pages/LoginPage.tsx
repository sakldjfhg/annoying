import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageShell from "../components/PageShell";
import { useFlow } from "../context/useFlow";

function LoginPage() {
  const navigate = useNavigate();
  const {
    attemptedUsername,
    setAttemptedUsername,
    attemptedPassword,
    setAttemptedPassword,
  } = useFlow();

  const [error, setError] = useState("");

  const handleSignIn = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!attemptedUsername.trim() || !attemptedPassword.trim()) {
      setError("Please enter a username and password so we can reject them.");
      return;
    }

    setError("Incorrect password. Naturally.");
  };

  return (
    <PageShell
      title="Sign in"
      subtitle="Welcome back. Please enter your credentials so we can say they are wrong."
    >
      <form onSubmit={handleSignIn} className="form-stack">
        <label className="field">
          <span>Username</span>
          <input
            value={attemptedUsername}
            onChange={(e) => setAttemptedUsername(e.target.value)}
            placeholder="Enter username"
          />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            type="password"
            value={attemptedPassword}
            onChange={(e) => setAttemptedPassword(e.target.value)}
            placeholder="Enter password"
          />
        </label>

        {error ? <p className="error-text">{error}</p> : null}

        <div className="button-row">
          <button type="submit">Sign in</button>
          <button
            type="button"
            className="button-secondary"
            onClick={() => navigate("/forgot-password")}
          >
            Forgot password?
          </button>
        </div>
      </form>
    </PageShell>
  );
}

export default LoginPage;
