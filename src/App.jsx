import React, { useEffect, useRef, useState } from "react";

const binaryPassword = "01000011 01000001 01001110 01000100 01011001";

const desktopApps = [
  { id: "bank", icon: "$", iconClass: "bank-icon", label: "PMS Candy Fund" },
  { id: "browser", icon: "B", iconClass: "browser-icon", label: "Browser" },
  { id: "passwords", icon: "P", iconClass: "passwords-icon", label: "Password Manager" },
  { id: "mail", icon: "M", iconClass: "mail-icon", label: "Mail" },
  { id: "notes", icon: "N", iconClass: "notes-icon", label: "Sticky Notes" },
  { id: "calculator", icon: "+", iconClass: "calculator-icon", label: "Calculator" },
  { id: "weather", icon: "W", iconClass: "weather-icon", label: "Weather" },
  { id: "music", icon: "♪", iconClass: "music-icon", label: "Music Player" },
];

const windowTitles = {
  bank: "PMS Candy Fund — Secure Sign In",
  browser: "Browser",
  passwords: "Password Manager",
  mail: "Mail",
  notes: "Sticky Notes",
  calculator: "Calculator",
  weather: "Weather",
  music: "Music Player",
};

function AppWindow({ title, onClose, children }) {
  return (
    <section className="window" aria-label={`${title} application window`}>
      <header className="window-titlebar">
        <h2>{title}</h2>
        <button className="close-button" onClick={onClose} aria-label="Close window">
          ×
        </button>
      </header>
      <div className="window-content">{children}</div>
    </section>
  );
}

function BankApp({ onSuccess }) {
  const [message, setMessage] = useState("");
  const passwordInput = useRef(null);

  useEffect(() => {
    passwordInput.current?.focus();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const password = formData.get("password").trim().toUpperCase();

    if (password === "CANDY") {
      onSuccess();
      return;
    }

    setMessage("That password did not work. Check the Password Manager.");
  }

  return (
    <div className="card">
      <h3>Welcome to PMS Candy Fund</h3>
      <p className="muted">
        This is a fictional training bank. Sign in to finish the desktop puzzle.
      </p>
      <form onSubmit={handleSubmit}>
        <label className="form-field">
          Username
          <input name="username" value="PMS Candy Fund" readOnly autoComplete="off" />
        </label>
        <label className="form-field">
          Password
          <input
            ref={passwordInput}
            name="password"
            type="password"
            placeholder="Enter the decoded password"
            autoComplete="off"
            required
          />
        </label>
        <button className="primary-button" type="submit">Enter bank</button>
        <p className="message" role="status" aria-live="polite">{message}</p>
      </form>
    </div>
  );
}

function BrowserApp() {
  const [view, setView] = useState("history");
  const [binary, setBinary] = useState("");
  const [decoded, setDecoded] = useState("Decoded text will appear here.");
  const [message, setMessage] = useState("");
  const [decodeSucceeded, setDecodeSucceeded] = useState(false);

  function decodeBinary() {
    const trimmedBinary = binary.trim();
    const validGroups = /^(?:[01]{8})(?:\s+[01]{8})*$/.test(trimmedBinary);

    if (!validGroups) {
      setMessage("Enter one or more groups of exactly 8 binary digits.");
      setDecodeSucceeded(false);
      setDecoded("Decoded text will appear here.");
      return;
    }

    const text = trimmedBinary
      .split(/\s+/)
      .map((group) => String.fromCharCode(Number.parseInt(group, 2)))
      .join("");

    setMessage("Decoded successfully.");
    setDecodeSucceeded(true);
    setDecoded(text);
  }

  return (
    <>
      <nav className="browser-toolbar" aria-label="Browser pages">
        <button
          className="browser-tab"
          onClick={() => setView("history")}
          aria-pressed={view === "history"}
        >
          History
        </button>
        <button
          className="browser-tab"
          onClick={() => setView("decoder")}
          aria-pressed={view === "decoder"}
        >
          Binary Decoder
        </button>
      </nav>
      {view === "history" ? (
        <div className="card">
          <h3>Recently visited</h3>
          <ul className="history-list">
            <li>
              <strong>PMS Candy Fund — Training Login</strong>
              <span>Today · fictional local page</span>
            </li>
            <li>
              <strong>Binary for Beginners</strong>
              <span>Today · “Eight bits can represent a character.”</span>
            </li>
            <li>
              <strong>CandyOS Help</strong>
              <span>Yesterday · “Try the apps on your desktop.”</span>
            </li>
          </ul>
        </div>
      ) : (
        <div className="card">
          <h3>Binary to Text</h3>
          <p className="muted">
            Paste binary groups separated by spaces. Each group should contain 8 bits.
          </p>
          <label className="form-field" htmlFor="binary-input">Binary code</label>
          <textarea
            className="decoder-input"
            id="binary-input"
            value={binary}
            onChange={(event) => setBinary(event.target.value)}
            placeholder="Example: 01000001 01000010"
          />
          <button className="primary-button" onClick={decodeBinary} type="button">Decode</button>
          <p className={`message${decodeSucceeded ? " success" : ""}`} role="status" aria-live="polite">
            {message}
          </p>
          <div className="decoded-result" aria-live="polite">{decoded}</div>
        </div>
      )}
    </>
  );
}

function PasswordManagerApp() {
  return (
    <div className="card">
      <h3>Saved training account</h3>
      <p className="muted">Account: <strong>PMS Candy Fund</strong></p>
      <p className="muted">Stored password data (binary):</p>
      <code className="binary-code">{binaryPassword}</code>
      <p className="hint">
        Tip: this is encoded text, not real encryption. Look for a decoder in the Browser.
      </p>
    </div>
  );
}

function MailApp() {
  return (
    <div className="card">
      <h3>Inbox <span className="muted">(1 message)</span></h3>
      <div className="mail-row">
        <strong>Training helper</strong>
        <small>Subject: A little hint</small>
        <p>
          Passwords can be written as binary. The browser has a decoder, and each
          group of eight bits makes one character.
        </p>
      </div>
    </div>
  );
}

function PuzzleAppContent({ app, onSuccess }) {
  switch (app) {
    case "bank":
      return <BankApp onSuccess={onSuccess} />;
    case "browser":
      return <BrowserApp />;
    case "passwords":
      return <PasswordManagerApp />;
    case "mail":
      return <MailApp />;
    case "notes":
      return (
        <div className="card">
          <h3>Notes on the desktop</h3>
          <p>
            Not every app is part of the puzzle. If you get stuck, check the
            Password Manager and the Browser.
          </p>
        </div>
      );
    case "calculator":
      return (
        <div className="card">
          <h3>Calculator</h3>
          <p className="muted">
            Nothing to calculate for this puzzle. Just a regular calculator app
            that is not very helpful today.
          </p>
        </div>
      );
    case "weather":
      return (
        <div className="card">
          <h3>Today&apos;s forecast</h3>
          <p className="muted">Sunny with a 100% chance of candy. No puzzle clues in the forecast.</p>
        </div>
      );
    case "music":
      return (
        <div className="card">
          <h3>Now playing</h3>
          <p className="muted">🎵 The Waiting Room — 0:00</p>
          <p>This player has no tracks. Probably a distraction.</p>
        </div>
      );
    default:
      return null;
  }
}

export default function App() {
  const [activeApp, setActiveApp] = useState(null);
  const [isEscaped, setIsEscaped] = useState(false);

  function closeApp() {
    setActiveApp(null);
  }

  function restartPuzzle() {
    setActiveApp(null);
    setIsEscaped(false);
  }

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") closeApp();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const title = isEscaped ? "Training Complete" : windowTitles[activeApp];

  return (
    <main className="desktop">
      <header className="desktop-header">
        <div>
          <p className="eyebrow">SIMULATED TRAINING ENVIRONMENT</p>
          <h1>CandyOS</h1>
        </div>
        <div className="desktop-status">
          <span className="status-dot" />
          Offline puzzle VM
        </div>
      </header>

      <section className="desktop-icons" aria-label="Desktop apps">
        {desktopApps.map((app) => (
          <button
            className="desktop-icon"
            key={app.id}
            onClick={() => setActiveApp(app.id)}
          >
            <span className={`app-icon ${app.iconClass}`} aria-hidden="true">{app.icon}</span>
            <span>{app.label}</span>
          </button>
        ))}
      </section>

      {activeApp && (
        <AppWindow title={title} onClose={closeApp}>
          {isEscaped ? (
            <div className="success-panel">
              <span className="success-icon" aria-hidden="true">✓</span>
              <h3>You escaped!</h3>
              <p>You found the binary password and entered the fictional bank safely.</p>
              <p><strong>Puzzle complete. Nice work!</strong></p>
            </div>
          ) : (
            <PuzzleAppContent app={activeApp} onSuccess={() => setIsEscaped(true)} />
          )}
        </AppWindow>
      )}

      <footer className="taskbar">
        <div className="taskbar-brand"><span className="brand-mark">C</span> CandyOS</div>
        <p>Training VM · Fictional apps and data only</p>
        <button className="restart-button" onClick={restartPuzzle}>Restart Puzzle</button>
      </footer>
    </main>
  );
}
