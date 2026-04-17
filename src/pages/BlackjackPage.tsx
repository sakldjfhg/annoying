import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageShell from "../components/PageShell";
import { useFlow } from "../context/useFlow";

type Suit = "♠" | "♥" | "♦" | "♣";
type Rank =
  | "A"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"
  | "9"
  | "10"
  | "J"
  | "Q"
  | "K";

type Card = {
  suit: Suit;
  rank: Rank;
  id: string;
};

type RoundStatus =
  | "playing"
  | "player-bust"
  | "dealer-bust"
  | "player-win"
  | "dealer-win"
  | "push";

const suits: Suit[] = ["♠", "♥", "♦", "♣"];
const ranks: Rank[] = [
  "A",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "J",
  "Q",
  "K",
];

function createDeck(): Card[] {
  const deck: Card[] = [];

  for (const suit of suits) {
    for (const rank of ranks) {
      deck.push({
        suit,
        rank,
        id: `${rank}-${suit}-${crypto.randomUUID()}`,
      });
    }
  }

  return deck;
}

function shuffleDeck(deck: Card[]) {
  const shuffled = [...deck];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[index],
    ];
  }

  return shuffled;
}

function getCardValue(card: Card) {
  if (card.rank === "A") return 11;
  if (card.rank === "K" || card.rank === "Q" || card.rank === "J") return 10;
  return Number(card.rank);
}

function calculateHandTotal(hand: Card[]) {
  let total = hand.reduce((sum, card) => sum + getCardValue(card), 0);
  let aceCount = hand.filter((card) => card.rank === "A").length;

  while (total > 21 && aceCount > 0) {
    total -= 10;
    aceCount -= 1;
  }

  return total;
}

function getVisibleDealerTotal(hand: Card[], revealDealer: boolean) {
  if (revealDealer) return calculateHandTotal(hand);
  if (hand.length === 0) return 0;
  return getCardValue(hand[0]);
}

function generatePassword() {
  const wordsA = [
    "BUNNY",
    "LASER",
    "MUFFIN",
    "GRAVY",
    "COSMIC",
    "TURBO",
    "WIZARD",
    "BANANA",
  ];
  const wordsB = [
    "TRAIN",
    "PENGUIN",
    "CASINO",
    "MEATBALL",
    "UNICORN",
    "THUNDER",
    "PASSWORD",
    "BISCUIT",
  ];
  const symbols = ["!", "@", "#", "$", "%", "&"];
  const first = wordsA[Math.floor(Math.random() * wordsA.length)];
  const second = wordsB[Math.floor(Math.random() * wordsB.length)];
  const number = Math.floor(100 + Math.random() * 900);
  const symbol = symbols[Math.floor(Math.random() * symbols.length)];

  return `${first}-${second}-${number}${symbol}`;
}

function getStatusMessage(
  status: RoundStatus,
  playerTotal: number,
  dealerTotal: number,
) {
  switch (status) {
    case "player-bust":
      return `You busted with ${playerTotal}. The house is delighted.`;
    case "dealer-bust":
      return `Dealer busted with ${dealerTotal}. Security has been compromised.`;
    case "player-win":
      return `You win ${playerTotal} to ${dealerTotal}. Against all odds, that worked.`;
    case "dealer-win":
      return `House wins ${dealerTotal} to ${playerTotal}. Please try suffering again.`;
    case "push":
      return `Tie game at ${playerTotal}. House rules say ties are emotionally devastating.`;
    default:
      return "Beat the house to recover your password.";
  }
}

function createInitialRound() {
  const shuffled = shuffleDeck(createDeck());

  return {
    deck: shuffled.slice(4),
    playerHand: [shuffled[0], shuffled[2]],
    dealerHand: [shuffled[1], shuffled[3]],
    status: "playing" as RoundStatus,
    revealDealer: false,
    isDealerTurn: false,
  };
}

function BlackjackPage() {
  const navigate = useNavigate();
  const { setBlackjackComplete, setGeneratedPassword } = useFlow();

  const initialRound = useMemo(() => createInitialRound(), []);

  const [deck, setDeck] = useState<Card[]>(initialRound.deck);
  const [playerHand, setPlayerHand] = useState<Card[]>(initialRound.playerHand);
  const [dealerHand, setDealerHand] = useState<Card[]>(initialRound.dealerHand);
  const [status, setStatus] = useState<RoundStatus>(initialRound.status);
  const [revealDealer, setRevealDealer] = useState(initialRound.revealDealer);
  const [isDealerTurn, setIsDealerTurn] = useState(initialRound.isDealerTurn);

  const playerTotal = useMemo(
    () => calculateHandTotal(playerHand),
    [playerHand],
  );
  const dealerTotal = useMemo(
    () => calculateHandTotal(dealerHand),
    [dealerHand],
  );
  const visibleDealerTotal = useMemo(
    () => getVisibleDealerTotal(dealerHand, revealDealer),
    [dealerHand, revealDealer],
  );

  const startNewRound = () => {
    const nextRound = createInitialRound();

    setDeck(nextRound.deck);
    setPlayerHand(nextRound.playerHand);
    setDealerHand(nextRound.dealerHand);
    setStatus(nextRound.status);
    setRevealDealer(nextRound.revealDealer);
    setIsDealerTurn(nextRound.isDealerTurn);
  };

  const handleGetTemporaryPassword = () => {
    const password = generatePassword();
    setBlackjackComplete(true);
    setGeneratedPassword(password);
    navigate("/password-reveal");
  };

  const handleHit = () => {
    if (status !== "playing" || isDealerTurn || deck.length === 0) return;

    const nextCard = deck[0];
    const nextPlayerHand = [...playerHand, nextCard];
    const nextPlayerTotal = calculateHandTotal(nextPlayerHand);

    setPlayerHand(nextPlayerHand);
    setDeck((current) => current.slice(1));

    if (nextPlayerTotal > 21) {
      setRevealDealer(true);
      setStatus("player-bust");
    }
  };

  const handleStand = async () => {
    if (status !== "playing" || isDealerTurn) return;

    setRevealDealer(true);
    setIsDealerTurn(true);

    let currentDealerHand = [...dealerHand];
    let remainingDeck = [...deck];

    while (
      calculateHandTotal(currentDealerHand) < 17 &&
      remainingDeck.length > 0
    ) {
      await new Promise((resolve) => window.setTimeout(resolve, 700));
      currentDealerHand = [...currentDealerHand, remainingDeck[0]];
      remainingDeck = remainingDeck.slice(1);
      setDealerHand(currentDealerHand);
      setDeck(remainingDeck);
    }

    const finalDealerTotal = calculateHandTotal(currentDealerHand);
    const finalPlayerTotal = calculateHandTotal(playerHand);

    if (finalDealerTotal > 21) {
      setStatus("dealer-bust");
    } else if (finalDealerTotal > finalPlayerTotal) {
      setStatus("dealer-win");
    } else if (finalDealerTotal < finalPlayerTotal) {
      setStatus("player-win");
    } else {
      setStatus("dealer-win");
    }

    setIsDealerTurn(false);
  };

  const canPlay = status === "playing" && !isDealerTurn;

  return (
    <PageShell
      title="Beat the house to get your new password"
      subtitle="Security challenge: win a hand of blackjack to prove you are definitely you."
    >
      <div className="blackjack-page">
        <div className="blackjack-alert">
          <strong>Security Challenge:</strong> Win a hand of blackjack to
          generate your new password. Beat the house and your new password will
          be revealed.
        </div>

        <div className="blackjack-board">
          <section className="blackjack-hand-section">
            <p className="blackjack-label">
              Dealer {revealDealer ? `(${dealerTotal})` : "(?)"}
            </p>

            <div className="blackjack-cards">
              {dealerHand.map((card, index) => {
                const hideCard = index === 1 && !revealDealer;

                return (
                  <div
                    key={card.id}
                    className={`playing-card ${hideCard ? "playing-card--hidden" : ""}`}
                  >
                    {hideCard ? (
                      <span className="playing-card-back">?</span>
                    ) : (
                      <>
                        <span
                          className={`playing-card-rank ${
                            card.suit === "♥" || card.suit === "♦"
                              ? "playing-card-rank--red"
                              : ""
                          }`}
                        >
                          {card.rank}
                        </span>
                        <span
                          className={`playing-card-suit ${
                            card.suit === "♥" || card.suit === "♦"
                              ? "playing-card-suit--red"
                              : ""
                          }`}
                        >
                          {card.suit}
                        </span>
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            {!revealDealer ? (
              <p className="blackjack-subtext">
                Visible total: {visibleDealerTotal}
              </p>
            ) : null}
          </section>

          <section className="blackjack-hand-section">
            <p className="blackjack-label">You ({playerTotal})</p>

            <div className="blackjack-cards">
              {playerHand.map((card) => (
                <div key={card.id} className="playing-card">
                  <span
                    className={`playing-card-rank ${
                      card.suit === "♥" || card.suit === "♦"
                        ? "playing-card-rank--red"
                        : ""
                    }`}
                  >
                    {card.rank}
                  </span>
                  <span
                    className={`playing-card-suit ${
                      card.suit === "♥" || card.suit === "♦"
                        ? "playing-card-suit--red"
                        : ""
                    }`}
                  >
                    {card.suit}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div
          className={`info-box blackjack-status-box ${
            status === "dealer-win" || status === "player-bust"
              ? "blackjack-status-box--loss"
              : ""
          }`}
        >
          <p>{getStatusMessage(status, playerTotal, dealerTotal)}</p>
          {isDealerTurn ? (
            <p className="wheel-helper-text">
              Dealer is thinking very slowly...
            </p>
          ) : null}
        </div>

        <div className="button-row">
          <button onClick={handleHit} disabled={!canPlay}>
            Hit
          </button>
          <button onClick={handleStand} disabled={!canPlay}>
            Stand
          </button>
          {status === "dealer-bust" || status === "player-win" ? (
            <button
              className="button-secondary"
              onClick={handleGetTemporaryPassword}
            >
              Get temporary password
            </button>
          ) : status !== "playing" ? (
            <button className="button-secondary" onClick={startNewRound}>
              Play again
            </button>
          ) : null}
        </div>
      </div>
    </PageShell>
  );
}

export default BlackjackPage;
