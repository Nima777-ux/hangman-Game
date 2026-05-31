// App.jsx
import React, { useState, useEffect } from "react";
import "./App.css";

const WORDS = [
  {
    word: "REACT",
    hint: "A popular JavaScript library for building user interfaces",
  },
  { word: "JAVASCRIPT", hint: "The programming language of the web" },
  { word: "COMPONENT", hint: "A reusable piece of UI in React" },
  { word: "STATE", hint: "Data that can change over time in a component" },
  {
    word: "PROPS",
    hint: "Short for properties, used to pass data between components",
  },
  { word: "HOOKS", hint: "Functions that let you use React features" },
  {
    word: "VIRTUALDOM",
    hint: "A lightweight copy of the actual DOM used for performance",
  },
  {
    word: "JSX",
    hint: "A syntax extension that looks like HTML but works in JavaScript",
  },
  { word: "RERENDER", hint: "What happens when a component's state changes" },
  { word: "USESTATE", hint: "The most common React Hook" },
];

const Hangman = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [wrongGuesses, setWrongGuesses] = useState(0);
  const [gameStatus, setGameStatus] = useState("playing"); // playing, won, lost
  const [showHint, setShowHint] = useState(false);
  const [animation, setAnimation] = useState("");

  const currentWord = WORDS[currentWordIndex].word;
  const currentHint = WORDS[currentWordIndex].hint;
  const maxWrongAttempts = 6;

  const wordDisplay = currentWord
    .split("")
    .map((letter) => (guessedLetters.includes(letter) ? letter : "_"))
    .join(" ");

  const isWordComplete = wordDisplay.replace(/ /g, "") === currentWord;

  // Check win/loss conditions
  useEffect(() => {
    if (isWordComplete && gameStatus === "playing") {
      setGameStatus("won");
      setAnimation("celebrate");
      setTimeout(() => setAnimation(""), 1000);
    } else if (wrongGuesses >= maxWrongAttempts && gameStatus === "playing") {
      setGameStatus("lost");
      setAnimation("shake");
      setTimeout(() => setAnimation(""), 800);
    }
  }, [isWordComplete, wrongGuesses, gameStatus]);

  const handleGuess = (letter) => {
    if (gameStatus !== "playing") return;
    if (guessedLetters.includes(letter)) return;

    setGuessedLetters([...guessedLetters, letter]);

    if (!currentWord.includes(letter)) {
      setWrongGuesses((prev) => prev + 1);
      setAnimation("wrong");
      setTimeout(() => setAnimation(""), 500);
    } else {
      setAnimation("correct");
      setTimeout(() => setAnimation(""), 500);
    }
  };

  const resetGame = () => {
    setGuessedLetters([]);
    setWrongGuesses(0);
    setGameStatus("playing");
    setShowHint(false);
    setAnimation("");
  };

  const nextWord = () => {
    const nextIndex = (currentWordIndex + 1) % WORDS.length;
    setCurrentWordIndex(nextIndex);
    resetGame();
  };

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  return (
    <div className="hangman-container">
      <div className="game-header">
        <h1>🎭 HANGMAN</h1>
        <div className="score">
          Word: {currentWordIndex + 1} / {WORDS.length}
        </div>
      </div>

      <div className={`game-board ${animation}`}>
        <div className="hangman-drawing">
          <svg height="250" width="200" viewBox="0 0 200 250">
            {/* Base */}
            <line
              x1="20"
              y1="230"
              x2="180"
              y2="230"
              stroke="#333"
              strokeWidth="4"
            />
            <line
              x1="50"
              y1="230"
              x2="50"
              y2="20"
              stroke="#333"
              strokeWidth="4"
            />
            <line
              x1="50"
              y1="20"
              x2="140"
              y2="20"
              stroke="#333"
              strokeWidth="4"
            />
            <line
              x1="140"
              y1="20"
              x2="140"
              y2="50"
              stroke="#333"
              strokeWidth="4"
            />

            {/* Head */}
            {wrongGuesses >= 1 && (
              <circle
                cx="140"
                cy="70"
                r="20"
                stroke="#333"
                strokeWidth="3"
                fill="none"
                className="draw-part head"
              />
            )}
            {/* Body */}
            {wrongGuesses >= 2 && (
              <line
                x1="140"
                y1="90"
                x2="140"
                y2="150"
                stroke="#333"
                strokeWidth="3"
                className="draw-part body"
              />
            )}
            {/* Left Arm */}
            {wrongGuesses >= 3 && (
              <line
                x1="140"
                y1="110"
                x2="110"
                y2="130"
                stroke="#333"
                strokeWidth="3"
                className="draw-part arm-left"
              />
            )}
            {/* Right Arm */}
            {wrongGuesses >= 4 && (
              <line
                x1="140"
                y1="110"
                x2="170"
                y2="130"
                stroke="#333"
                strokeWidth="3"
                className="draw-part arm-right"
              />
            )}
            {/* Left Leg */}
            {wrongGuesses >= 5 && (
              <line
                x1="140"
                y1="150"
                x2="115"
                y2="180"
                stroke="#333"
                strokeWidth="3"
                className="draw-part leg-left"
              />
            )}
            {/* Right Leg */}
            {wrongGuesses >= 6 && (
              <line
                x1="140"
                y1="150"
                x2="165"
                y2="180"
                stroke="#333"
                strokeWidth="3"
                className="draw-part leg-right"
              />
            )}
          </svg>
        </div>

        <div className="word-display">
          {wordDisplay.split("").map((char, idx) => (
            <div key={idx} className="letter-tile">
              {char}
            </div>
          ))}
        </div>

        <div className="hint-section">
          <button
            className="hint-button"
            onClick={() => setShowHint(!showHint)}
          >
            💡 {showHint ? "Hide Hint" : "Show Hint"}
          </button>
          {showHint && (
            <div className="hint-text">
              <span className="hint-label">Hint:</span> {currentHint}
            </div>
          )}
        </div>

        <div className="keyboard">
          {alphabet.map((letter) => (
            <button
              key={letter}
              className={`key ${guessedLetters.includes(letter) ? (currentWord.includes(letter) ? "correct" : "wrong") : ""}`}
              onClick={() => handleGuess(letter)}
              disabled={
                guessedLetters.includes(letter) || gameStatus !== "playing"
              }
            >
              {letter}
            </button>
          ))}
        </div>

        <div className="wrong-count">
          ❌ Wrong Guesses: {wrongGuesses} / {maxWrongAttempts}
        </div>

        {gameStatus !== "playing" && (
          <div className={`game-message ${gameStatus}`}>
            <div className="message-content">
              {gameStatus === "won" ? (
                <>
                  <span className="emoji">🎉</span>
                  <h2>Congratulations!</h2>
                  <p>You guessed the word!</p>
                </>
              ) : (
                <>
                  <span className="emoji">💀</span>
                  <h2>Game Over!</h2>
                  <p>
                    The word was: <strong>{currentWord}</strong>
                  </p>
                </>
              )}
              <div className="message-buttons">
                <button className="next-button" onClick={nextWord}>
                  Next Word →
                </button>
                <button className="reset-button" onClick={resetGame}>
                  Play Again
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Hangman;
