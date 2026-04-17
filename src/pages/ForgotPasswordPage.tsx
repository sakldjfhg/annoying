import { useNavigate } from "react-router-dom";
import PageShell from "../components/PageShell";
import { useFlow } from "../context/useFlow";

function ForgotPasswordPage() {
  const navigate = useNavigate();
  const { email, setEmail } = useFlow();

  const handleContinue = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate("/wheel");
  };

  return (
    <PageShell
      title="Forgot password"
      subtitle="Enter your email so we can absolutely not email you anything useful."
    >
      <form onSubmit={handleContinue} className="form-stack">
        <label className="field">
          <span>Email address</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </label>

        <div className="button-row">
          <button type="submit">Continue to security challenge</button>
          <button
            type="button"
            className="button-secondary"
            onClick={() => navigate("/")}
          >
            Back to login
          </button>
        </div>
      </form>
    </PageShell>
  );
}

export default ForgotPasswordPage;
