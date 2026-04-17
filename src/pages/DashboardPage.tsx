import { useNavigate } from "react-router-dom";
import PageShell from "../components/PageShell";
import { useFlow } from "../context/useFlow";

function DashboardPage() {
  const navigate = useNavigate();
  const { resetFlow, email } = useFlow();

  const handleStartOver = () => {
    resetFlow();
    navigate("/");
  };

  return (
    <PageShell
      title="Dashboard"
      subtitle="Congratulations. You have successfully suffered your way into the account."
    >
      <div className="info-box">
        <p>
          <strong>Recovered email:</strong> {email || "none entered"}
        </p>
      </div>

      <div className="button-grid">
        <button onClick={() => navigate("/wheel")}>Play loading wheel</button>
        <button onClick={() => navigate("/blackjack")}>Play blackjack</button>
        <button onClick={() => navigate("/horse-race")}>Play horse race</button>
        <button onClick={() => navigate("/wordle")}>Play wordle</button>
        <button className="button-secondary" onClick={handleStartOver}>
          Log out
        </button>
      </div>
    </PageShell>
  );
}

export default DashboardPage;
