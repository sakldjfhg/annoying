import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageShell from "../components/PageShell";
import { useFlow } from "../context/useFlow";

const WORD_LENGTH = 5;
const MAX_GUESSES = 6;

const possibleAnswers = [
  "TOKEN",
  "LOGIN",
  "HORSE",
  "HOUSE",
  "RESET",
  "LUCKY",
  "HUMAN",
  "ROBOT",
  "WHEEL",
  "CARDS",
];

type TileStatus = "correct" | "present" | "absent";

type LetterResult = {
  letter: string;
  status: TileStatus;
};

function evaluateGuess(guess: string, answer: string): LetterResult[] {
  const result: LetterResult[] = Array.from(guess).map((letter) => ({
    letter,
    status: "absent",
  }));

  const answerLetters = answer.split("");
  const guessLetters = guess.split("");

  for (let i = 0; i < WORD_LENGTH; i += 1) {
    if (guessLetters[i] === answerLetters[i]) {
      result[i].status = "correct";
      answerLetters[i] = "";
      guessLetters[i] = "";
    }
  }

  for (let i = 0; i < WORD_LENGTH; i += 1) {
    if (!guessLetters[i]) continue;

    const foundIndex = answerLetters.indexOf(guessLetters[i]);
    if (foundIndex !== -1) {
      result[i].status = "present";
      answerLetters[foundIndex] = "";
    }
  }

  return result;
}

function WordlePage() {
  const navigate = useNavigate();
  const { setDiceComplete } = useFlow();

  const [answer, setAnswer] = useState(() => {
    return possibleAnswers[Math.floor(Math.random() * possibleAnswers.length)];
  });

  const [guesses, setGuesses] = useState<LetterResult[][]>([]);
  const [currentGuess, setCurrentGuess] = useState("");
  const [message, setMessage] = useState(
    "Guess the secret word to verify your identity.",
  );
  const [gameStatus, setGameStatus] = useState<"playing" | "won" | "lost">(
    "playing",
  );

  const currentRow = guesses.length;

  const keyboardLetterStates = useMemo(() => {
    const states: Record<string, TileStatus> = {};

    for (const guess of guesses) {
      for (const tile of guess) {
        const existing = states[tile.letter];

        if (tile.status === "correct") {
          states[tile.letter] = "correct";
        } else if (tile.status === "present" && existing !== "correct") {
          states[tile.letter] = "present";
        } else if (!existing) {
          states[tile.letter] = "absent";
        }
      }
    }

    return states;
  }, [guesses]);

  const submitGuess = useCallback(() => {
    if (gameStatus !== "playing") return;

    if (currentGuess.length !== WORD_LENGTH) {
      setMessage("Your verification word must be 5 letters.");
      return;
    }

    const upperGuess = currentGuess.toUpperCase();

    if (!possibleAnswers.includes(upperGuess)) {
      setMessage("That is not in our extremely secure dictionary.");
      return;
    }

    const evaluatedGuess = evaluateGuess(upperGuess, answer);
    const nextGuesses = [...guesses, evaluatedGuess];

    setGuesses(nextGuesses);
    setCurrentGuess("");

    if (upperGuess === answer) {
      setGameStatus("won");
      setDiceComplete(true);
      setMessage("Identity confirmed. Against all odds, that was correct.");
      return;
    }

    if (nextGuesses.length >= MAX_GUESSES) {
      setGameStatus("lost");
      setMessage(`Access denied. The word was ${answer}.`);
      return;
    }

    setMessage("Incorrect. Please continue proving your humanity.");
  }, [answer, currentGuess, gameStatus, guesses, setDiceComplete]);

  const handleKeyPress = useCallback(
    (key: string) => {
      if (gameStatus !== "playing") return;

      if (key === "ENTER") {
        submitGuess();
        return;
      }

      if (key === "BACKSPACE") {
        setCurrentGuess((current) => current.slice(0, -1));
        return;
      }

      if (/^[A-Z]$/.test(key) && currentGuess.length < WORD_LENGTH) {
        setCurrentGuess((current) => current + key);
      }
    },
    [currentGuess.length, gameStatus, submitGuess],
  );

  useEffect(() => {
    const handlePhysicalKeyboard = (event: KeyboardEvent) => {
      if (gameStatus !== "playing") return;

      const activeElement = document.activeElement;
      const isTypingInField =
        activeElement instanceof HTMLInputElement ||
        activeElement instanceof HTMLTextAreaElement ||
        activeElement instanceof HTMLSelectElement ||
        activeElement?.getAttribute("contenteditable") === "true";

      if (isTypingInField) return;

      if (event.key === "Enter") {
        event.preventDefault();
        handleKeyPress("ENTER");
        return;
      }

      if (event.key === "Backspace") {
        event.preventDefault();
        handleKeyPress("BACKSPACE");
        return;
      }

      if (/^[a-zA-Z]$/.test(event.key)) {
        event.preventDefault();
        handleKeyPress(event.key.toUpperCase());
      }
    };

    window.addEventListener("keydown", handlePhysicalKeyboard);

    return () => {
      window.removeEventListener("keydown", handlePhysicalKeyboard);
    };
  }, [gameStatus, handleKeyPress]);

  const handleRestart = () => {
    const nextAnswer =
      possibleAnswers[Math.floor(Math.random() * possibleAnswers.length)];

    setAnswer(nextAnswer);
    setGuesses([]);
    setCurrentGuess("");
    setGameStatus("playing");
    setMessage("Guess the secret word to verify your identity.");
  };

  const alphabetRows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

  return (
    <PageShell
      title="Two-Factor Authentication"
      subtitle="Guess the secret five-letter word to complete verification."
    >
      <div className="wordle-page">
        <div className="wordle-alert">
          <strong>Verification Challenge:</strong> Guess the hidden five-letter
          word to prove you are human and continue to your account.
        </div>

        <div className="wordle-board">
          {Array.from({ length: MAX_GUESSES }).map((_, rowIndex) => {
            const guess = guesses[rowIndex];

            return (
              <div key={rowIndex} className="wordle-row">
                {Array.from({ length: WORD_LENGTH }).map((__, colIndex) => {
                  const guessedTile = guess?.[colIndex];
                  const currentLetter =
                    rowIndex === currentRow
                      ? (currentGuess[colIndex] ?? "")
                      : "";

                  const letter = guessedTile?.letter ?? currentLetter ?? "";
                  const statusClass = guessedTile
                    ? `wordle-tile--${guessedTile.status}`
                    : currentLetter
                      ? "wordle-tile--filled"
                      : "";

                  return (
                    <div
                      key={colIndex}
                      className={`wordle-tile ${statusClass}`}
                    >
                      {letter}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        <div className="info-box">
          <p>{message}</p>
        </div>

        <div className="wordle-keyboard">
          {alphabetRows.map((row) => (
            <div key={row} className="wordle-keyboard-row">
              {row.split("").map((letter) => (
                <button
                  key={letter}
                  type="button"
                  className={`wordle-key ${
                    keyboardLetterStates[letter]
                      ? `wordle-key--${keyboardLetterStates[letter]}`
                      : ""
                  }`}
                  onClick={() => handleKeyPress(letter)}
                  disabled={gameStatus !== "playing"}
                >
                  {letter}
                </button>
              ))}
            </div>
          ))}

          <div className="wordle-keyboard-row">
            <button
              type="button"
              className="wordle-key wordle-key--wide"
              onClick={() => handleKeyPress("ENTER")}
              disabled={gameStatus !== "playing"}
            >
              Enter
            </button>

            <button
              type="button"
              className="wordle-key wordle-key--wide"
              onClick={() => handleKeyPress("BACKSPACE")}
              disabled={gameStatus !== "playing"}
            >
              Backspace
            </button>
          </div>
        </div>

        <div className="button-row">
          {gameStatus === "won" ? (
            <button onClick={() => navigate("/dashboard")}>Continue</button>
          ) : null}

          {gameStatus === "lost" ? (
            <button className="button-secondary" onClick={handleRestart}>
              Try Again
            </button>
          ) : null}
        </div>
      </div>
    </PageShell>
  );
}

export default WordlePage;
