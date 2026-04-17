import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageShell from "../components/PageShell";
import { useFlow } from "../context/useFlow";

const wheelOptions = Array.from({ length: 10 }, (_, index) => index + 1);

const segmentColors = [
  "#6d7cff",
  "#7f6df2",
  "#a06bff",
  "#ff73b3",
  "#ff8a65",
  "#ffb84d",
  "#ffd166",
  "#7bdc65",
  "#38bdf8",
  "#4f8cff",
];

const WHEEL_SIZE = 320;
const CENTER = WHEEL_SIZE / 2;
const RADIUS = 145;
const LABEL_RADIUS = 105;
const SEGMENT_ANGLE = 360 / wheelOptions.length;

function polarToCartesian(
  centerX: number,
  centerY: number,
  radius: number,
  angleInDegrees: number,
) {
  const angleInRadians = (angleInDegrees * Math.PI) / 180;

  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

function describeSlice(startAngle: number, endAngle: number) {
  const start = polarToCartesian(CENTER, CENTER, RADIUS, startAngle);
  const end = polarToCartesian(CENTER, CENTER, RADIUS, endAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

  return [
    `M ${CENTER} ${CENTER}`,
    `L ${start.x} ${start.y}`,
    `A ${RADIUS} ${RADIUS} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`,
    "Z",
  ].join(" ");
}

function WheelPage() {
  const navigate = useNavigate();
  const { setLoadSeconds } = useFlow();

  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedValue, setSelectedValue] = useState<number | null>(null);

  const handleSpin = () => {
    if (isSpinning) return;

    const randomIndex = Math.floor(Math.random() * wheelOptions.length);
    const chosenSeconds = wheelOptions[randomIndex];
    const extraSpins = 6;

    // Segment centers are measured from the top.
    // To bring a chosen segment to the top pointer, rotate by:
    // full spins + the remaining amount to return that center to top.
    const centerFromTop = randomIndex * SEGMENT_ANGLE;
    const additionalRotation = extraSpins * 360 + (360 - centerFromTop);

    setIsSpinning(true);
    setSelectedValue(null);
    setRotation((previous) => previous + additionalRotation);

    window.setTimeout(() => {
      setLoadSeconds(chosenSeconds);
      setSelectedValue(chosenSeconds);
      setIsSpinning(false);

      window.setTimeout(() => {
        navigate("/loading");
      }, 1100);
    }, 4300);
  };

  return (
    <PageShell
      title="Page load calibration"
      subtitle="Spin the wheel to determine how long our system should make you wait."
    >
      <div className="wheel-page">
        <div className="wheel-stage">
          <div className="wheel-pointer" aria-hidden="true" />

          <div
            className="wheel-svg-wrap"
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            <svg
              className="wheel-svg"
              viewBox={`0 0 ${WHEEL_SIZE} ${WHEEL_SIZE}`}
              aria-label="Page load time wheel"
              role="img"
            >
              {wheelOptions.map((value, index) => {
                const centerFromTop = index * SEGMENT_ANGLE;
                const startTop = centerFromTop - SEGMENT_ANGLE / 2;
                const endTop = centerFromTop + SEGMENT_ANGLE / 2;

                // Convert top-based angles to SVG angles:
                // top = -90 in normal unit circle
                const startAngle = startTop - 90;
                const endAngle = endTop - 90;

                const labelAngle = (centerFromTop - 90) * (Math.PI / 180);
                const labelX = CENTER + LABEL_RADIUS * Math.cos(labelAngle);
                const labelY = CENTER + LABEL_RADIUS * Math.sin(labelAngle);

                return (
                  <g key={value}>
                    <path
                      d={describeSlice(startAngle, endAngle)}
                      fill={segmentColors[index % segmentColors.length]}
                      stroke="rgba(15, 23, 42, 0.18)"
                      strokeWidth="2"
                    />
                    <text
                      x={labelX}
                      y={labelY}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="wheel-svg-label"
                    >
                      {value}
                    </text>
                  </g>
                );
              })}

              <circle
                cx={CENTER}
                cy={CENTER}
                r="50"
                className="wheel-inner-ring"
              />
              <circle
                cx={CENTER}
                cy={CENTER}
                r="40"
                className="wheel-inner-core"
              />
              <text
                x={CENTER}
                y={CENTER}
                textAnchor="middle"
                dominantBaseline="middle"
                className="wheel-center-text"
              >
                LOAD
              </text>
            </svg>
          </div>
        </div>

        <div className="info-box">
          {selectedValue !== null ? (
            <p>
              Current selected wait time:{" "}
              <strong>{selectedValue} seconds</strong>
            </p>
          ) : null}

          <p className="wheel-helper-text">
            {isSpinning
              ? "Calibrating your inconvenience..."
              : selectedValue !== null
                ? `Congratulations. Your page will now take ${selectedValue} seconds to load.`
                : "Press spin to let fate decide your suffering."}
          </p>
        </div>

        <div className="button-row">
          <button onClick={handleSpin} disabled={isSpinning}>
            {isSpinning ? "Spinning..." : "Spin wheel"}
          </button>
        </div>
      </div>
    </PageShell>
  );
}

export default WheelPage;
