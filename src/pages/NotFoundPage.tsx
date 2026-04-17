import { useNavigate } from "react-router-dom";
import PageShell from "../components/PageShell";

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <PageShell
      title="404"
      subtitle="This page has been denied for your protection."
    >
      <div className="button-row">
        <button onClick={() => navigate("/")}>Return to login</button>
      </div>
    </PageShell>
  );
}

export default NotFoundPage;
