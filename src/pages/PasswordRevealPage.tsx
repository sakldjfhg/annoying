import { useNavigate } from "react-router-dom";
import PageShell from "../components/PageShell";
import { useFlow } from "../context/useFlow";

function PasswordRevealPage() {
  const navigate = useNavigate();
  const { generatedPassword } = useFlow();

  return (
    <PageShell
      title="Temporary password recovered"
      subtitle="Please memorize this deeply unserious password."
    >
      <div className="password-box">
        {generatedPassword || "NO-PASSWORD-GENERATED"}
      </div>

      <div className="button-row">
        <button onClick={() => navigate("/horse-race")}>
          Continue to sign in
        </button>
      </div>
    </PageShell>
  );
}

export default PasswordRevealPage;
