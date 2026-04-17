import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageShell from "../components/PageShell";
import { useFlow } from "../context/useFlow";

type Horse = {
  id: number;
  emoji: string;
  name: string;
  colorClass: string;
};

const horses: Horse[] = [
  {
    id: 1,
    emoji: "🐎",
    name: "Thunder Bolt",
    colorClass: "horse-race-name--gold",
  },
  {
    id: 2,
    emoji: "🏇",
    name: "Lightning Strike",
    colorClass: "horse-race-name--blue",
  },
  {
    id: 3,
    emoji: "🐴",
    name: "Midnight Runner",
    colorClass: "horse-race-name--purple",
  },
  {
    id: 4,
    emoji: "🦄",
    name: "Golden Gallop",
    colorClass: "horse-race-name--pink",
  },
  {
    id: 5,
    emoji: "🐎",
    name: "Storm Chaser",
    colorClass: "horse-race-name--green",
  },
];

type RaceStatus = "idle" | "racing" | "won" | "lost";

function HorseRacePage() {
  const navigate = useNavigate();
  const { setHorseRaceComplete } = useFlow();

  const [selectedHorseId, setSelectedHorseId] = useState<number | null>(null);
  const [raceStatus, setRaceStatus] = useState<RaceStatus>("idle");
  const [attempts, setAttempts] = useState(0);
  const [winnerId, setWinnerId] = useState<number | null>(null);
  const [horsePositions, setHorsePositions] = useState<number[]>([
    8, 8, 8, 8, 8,
  ]);

  const selectedHorse = useMemo(
    () => horses.find((horse) => horse.id === selectedHorseId) ?? null,
    [selectedHorseId],
  );

  const winnerHorse = useMemo(
    () => horses.find((horse) => horse.id === winnerId) ?? null,
    [winnerId],
  );

  const resetRace = () => {
    setRaceStatus("idle");
    setWinnerId(null);
    setSelectedHorseId(null);
    setHorsePositions([8, 8, 8, 8, 8]);
  };

  const runRace = () => {
    if (!selectedHorseId || raceStatus === "racing") return;

    setRaceStatus("racing");
    setWinnerId(null);

    const finalProgress = horses.map(() => 10 + Math.random() * 82);

    const guaranteedWinnerIndex = Math.floor(Math.random() * horses.length);
    finalProgress[guaranteedWinnerIndex] = 92 + Math.random() * 4;

    const duration = 2200;
    const frameRate = 40;
    const totalSteps = Math.floor(duration / frameRate);
    let currentStep = 0;

    const interval = window.setInterval(() => {
      currentStep += 1;
      const progressRatio = currentStep / totalSteps;

      const nextPositions = finalProgress.map((target, index) => {
        const wobble = Math.sin(progressRatio * Math.PI * 6 + index) * 1.5;
        const value = 8 + (target - 8) * progressRatio + wobble;
        return Math.max(8, Math.min(value, 96));
      });

      setHorsePositions(nextPositions);

      if (currentStep >= totalSteps) {
        window.clearInterval(interval);

        const winningIndex = finalProgress.indexOf(Math.max(...finalProgress));
        const winningHorseId = horses[winningIndex].id;

        setHorsePositions(finalProgress);
        setWinnerId(winningHorseId);
        setAttempts((current) => current + 1);

        if (winningHorseId === selectedHorseId) {
          setHorseRaceComplete(true);
          setRaceStatus("won");
        } else {
          setRaceStatus("lost");
        }
      }
    }, frameRate);
  };

  const handleContinue = () => {
    navigate("/wordle");
  };

  return (
    <PageShell
      title="Verify you are human"
      subtitle="Please complete the CAPTCHA to continue."
    >
      <div className="horse-race-page">
        <div className="horse-race-card">
          <h2 className="horse-race-title">Pick the Winning Horse</h2>

          <div className="horse-race-track">
            {horses.map((horse, index) => (
              <div key={horse.id} className="horse-race-lane-row">
                <div className="horse-race-lane-number">
                  {index === 0 ? "🏁" : `#${horse.id}`}
                </div>

                <div className="horse-race-lane-wrap">
                  <div className="horse-race-lane">
                    <div
                      className="horse-race-runner"
                      style={{ left: `${horsePositions[index]}%` }}
                    >
                      {horse.emoji}
                    </div>
                  </div>

                  <p className={`horse-race-name ${horse.colorClass}`}>
                    {horse.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="horse-race-controls">
          <p className="horse-race-select-label">Select your horse:</p>

          <div className="horse-race-picks">
            {horses.map((horse) => (
              <button
                key={horse.id}
                type="button"
                className={`horse-pick-button ${
                  selectedHorseId === horse.id
                    ? "horse-pick-button--selected"
                    : ""
                }`}
                onClick={() => setSelectedHorseId(horse.id)}
                disabled={raceStatus === "racing"}
              >
                #{horse.id} {horse.emoji}
              </button>
            ))}
          </div>

          <div className="button-row">
            {raceStatus === "won" ? (
              <button onClick={handleContinue}>Continue</button>
            ) : null}

            {raceStatus === "idle" || raceStatus === "racing" ? (
              <button
                onClick={runRace}
                disabled={!selectedHorseId || raceStatus === "racing"}
              >
                {raceStatus === "racing" ? "Racing..." : "Start Race! 🏁"}
              </button>
            ) : null}

            {raceStatus === "lost" ? (
              <button className="button-secondary" onClick={resetRace}>
                Try Again
              </button>
            ) : null}
          </div>

          {raceStatus === "lost" && winnerHorse && selectedHorse ? (
            <div className="horse-race-result horse-race-result--loss">
              ❌ Wrong! {winnerHorse.name} won, but you picked{" "}
              {selectedHorse.name}
            </div>
          ) : null}

          {raceStatus === "won" && winnerHorse ? (
            <div className="horse-race-result horse-race-result--win">
              ✅ Correct! {winnerHorse.name} won. Humanity verified.
            </div>
          ) : null}

          <p className="horse-race-attempts">Attempts: {attempts}</p>
          <p className="horse-race-footer">
            Pick the winning horse to prove you're human!
          </p>
        </div>
      </div>
    </PageShell>
  );
}

export default HorseRacePage;
