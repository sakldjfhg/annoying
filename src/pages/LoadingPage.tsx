import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageShell from "../components/PageShell";
import { useFlow } from "../context/useFlow";

function LoadingPage() {
  const navigate = useNavigate();
  const { loadSeconds } = useFlow();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const totalMs = loadSeconds * 1000;
    const stepMs = 100;
    const increment = 100 / (totalMs / stepMs);

    const interval = window.setInterval(() => {
      setProgress((prev) => {
        const nextValue = Math.min(prev + increment, 100);
        if (nextValue >= 100) {
          window.clearInterval(interval);
          window.setTimeout(() => navigate("/blackjack"), 400);
        }
        return nextValue;
      });
    }, stepMs);

    return () => window.clearInterval(interval);
  }, [loadSeconds, navigate]);

  return (
    <PageShell
      title="Loading secure recovery tools"
      subtitle={`Please wait ${loadSeconds} seconds while we pretend this is necessary.`}
    >
      <div className="progress-wrap">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <p>{Math.floor(progress)}%</p>
      </div>
    </PageShell>
  );
}

export default LoadingPage;
