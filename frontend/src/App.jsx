import { useState } from "react";

const DIFFICULTIES = ["Easy", "Medium", "Hard", "Very Hard"];

export default function App() {
  const [problem, setProblem] = useState("");
  const [difficulty, setDifficulty] = useState("Medium");
  const [attempts, setAttempts] = useState("");
  const [hint, setHint] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);

  const getHint = async () => {
    if (!problem.trim()) return setError("Please paste a problem first.");
    setError("");
    setLoading(true);
    setHint("");

    try {
      const res = await fetch("https://cp-hint-generator.onrender.com/api/hint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problem, difficulty, attempts }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setHint(data.hint);
      setHistory((prev) => [
        { problem: problem.slice(0, 80) + "...", hint: data.hint, difficulty },
        ...prev.slice(0, 4),
      ]);
    } catch (err) {
      setError("Failed to get hint. Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const clear = () => {
    setProblem("");
    setHint("");
    setAttempts("");
    setError("");
  };

  return (
    <div style={styles.root}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.logo}>
          <span style={styles.logoIcon}>⚡</span>
          <span style={styles.logoText}>CP<span style={styles.logoAccent}>Hint</span></span>
        </div>
        <p style={styles.tagline}>Think harder. Not longer.</p>
      </div>

      <div style={styles.layout}>
        {/* Main Panel */}
        <div style={styles.main}>
          {/* Problem Input */}
          <div style={styles.card}>
            <label style={styles.label}>
              <span style={styles.labelNum}>01</span> PASTE YOUR PROBLEM
            </label>
            <textarea
              style={styles.textarea}
              placeholder="Paste the full problem statement here..."
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              rows={8}
            />
          </div>

          {/* Controls */}
          <div style={styles.controls}>
            <div style={styles.card} >
              <label style={styles.label}>
                <span style={styles.labelNum}>02</span> DIFFICULTY
              </label>
              <div style={styles.diffRow}>
                {DIFFICULTIES.map((d) => (
                  <button
                    key={d}
                    style={{
                      ...styles.diffBtn,
                      ...(difficulty === d ? styles.diffBtnActive : {}),
                    }}
                    onClick={() => setDifficulty(d)}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div style={styles.card}>
              <label style={styles.label}>
                <span style={styles.labelNum}>03</span> WHAT HAVE YOU TRIED?
              </label>
              <textarea
                style={{ ...styles.textarea, height: "80px", fontSize: "13px" }}
                placeholder="Briefly describe your approach so far (optional)..."
                value={attempts}
                onChange={(e) => setAttempts(e.target.value)}
                rows={3}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div style={styles.btnRow}>
            <button style={styles.clearBtn} onClick={clear}>
              Clear
            </button>
            <button
              style={{ ...styles.hintBtn, opacity: loading ? 0.7 : 1 }}
              onClick={getHint}
              disabled={loading}
            >
              {loading ? (
                <span style={styles.loadingText}>
                  <span style={styles.dot}>●</span> Thinking...
                </span>
              ) : (
                "Get Hint →"
              )}
            </button>
          </div>

          {/* Error */}
          {error && <div style={styles.error}>{error}</div>}

          {/* Hint Output */}
          {hint && (
            <div style={styles.hintBox}>
              <div style={styles.hintHeader}>
                <span style={styles.hintTag}>💡 HINT</span>
                <span style={styles.hintDiff}>{difficulty}</span>
              </div>
              <p style={styles.hintText}>{hint}</p>
              <p style={styles.hintFooter}>
                Still stuck? Try implementing a brute force first, then optimize.
              </p>
            </div>
          )}
        </div>

        {/* Sidebar - History */}
        <div style={styles.sidebar}>
          <div style={styles.card}>
            <label style={styles.label}>
              <span style={styles.labelNum}>⟳</span> RECENT PROBLEMS
            </label>
            {history.length === 0 ? (
              <p style={styles.emptyHistory}>Your hint history will appear here.</p>
            ) : (
              history.map((item, i) => (
                <div key={i} style={styles.historyItem}>
                  <div style={styles.historyDiff}>{item.difficulty}</div>
                  <p style={styles.historyProblem}>{item.problem}</p>
                  <p style={styles.historyHint}>{item.hint.slice(0, 100)}...</p>
                </div>
              ))
            )}
          </div>

          {/* Tips */}
          <div style={{ ...styles.card, marginTop: "16px" }}>
            <label style={styles.label}>
              <span style={styles.labelNum}>★</span> PRO TIPS
            </label>
            {[
              "Always try brute force first",
              "Draw the problem on paper",
              "Think about edge cases early",
              "Look for patterns in examples",
            ].map((tip, i) => (
              <div key={i} style={styles.tip}>
                <span style={styles.tipDot}>›</span> {tip}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  root: {
    minHeight: "100vh",
    background: "#0a0a0f",
    color: "#e2e8f0",
    fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
    padding: "0 0 60px 0",
  },
  header: {
    padding: "32px 40px 24px",
    borderBottom: "1px solid #1e1e2e",
    marginBottom: "32px",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "6px",
  },
  logoIcon: { fontSize: "28px" },
  logoText: {
    fontSize: "28px",
    fontWeight: "800",
    letterSpacing: "-1px",
    color: "#f1f5f9",
  },
  logoAccent: { color: "#7c3aed" },
  tagline: {
    fontSize: "13px",
    color: "#64748b",
    margin: 0,
    letterSpacing: "2px",
    textTransform: "uppercase",
  },
  layout: {
    display: "flex",
    gap: "24px",
    padding: "0 40px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  main: { flex: 1, display: "flex", flexDirection: "column", gap: "16px" },
  sidebar: { width: "300px", flexShrink: 0 },
  card: {
    background: "#0f0f1a",
    border: "1px solid #1e1e2e",
    borderRadius: "8px",
    padding: "20px",
  },
  label: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "11px",
    letterSpacing: "2px",
    color: "#64748b",
    marginBottom: "12px",
    fontWeight: "700",
  },
  labelNum: {
    color: "#7c3aed",
    fontWeight: "900",
  },
  textarea: {
    width: "100%",
    background: "#070710",
    border: "1px solid #1e1e2e",
    borderRadius: "6px",
    color: "#e2e8f0",
    fontFamily: "inherit",
    fontSize: "14px",
    padding: "14px",
    resize: "vertical",
    outline: "none",
    lineHeight: "1.6",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  },
  controls: { display: "flex", gap: "16px" },
  diffRow: { display: "flex", gap: "8px", flexWrap: "wrap" },
  diffBtn: {
    padding: "6px 14px",
    background: "transparent",
    border: "1px solid #1e1e2e",
    borderRadius: "4px",
    color: "#64748b",
    cursor: "pointer",
    fontSize: "12px",
    fontFamily: "inherit",
    fontWeight: "600",
    letterSpacing: "1px",
    transition: "all 0.15s",
  },
  diffBtnActive: {
    background: "#7c3aed22",
    border: "1px solid #7c3aed",
    color: "#a78bfa",
  },
  btnRow: {
    display: "flex",
    gap: "12px",
    justifyContent: "flex-end",
  },
  clearBtn: {
    padding: "12px 24px",
    background: "transparent",
    border: "1px solid #1e1e2e",
    borderRadius: "6px",
    color: "#64748b",
    cursor: "pointer",
    fontSize: "13px",
    fontFamily: "inherit",
    fontWeight: "600",
  },
  hintBtn: {
    padding: "12px 32px",
    background: "linear-gradient(135deg, #7c3aed, #5b21b6)",
    border: "none",
    borderRadius: "6px",
    color: "#fff",
    cursor: "pointer",
    fontSize: "14px",
    fontFamily: "inherit",
    fontWeight: "700",
    letterSpacing: "0.5px",
    transition: "opacity 0.2s",
  },
  loadingText: { display: "flex", alignItems: "center", gap: "8px" },
  dot: { animation: "pulse 1s infinite" },
  error: {
    background: "#2d1515",
    border: "1px solid #7f1d1d",
    borderRadius: "6px",
    padding: "12px 16px",
    color: "#fca5a5",
    fontSize: "13px",
  },
  hintBox: {
    background: "#0d1117",
    border: "1px solid #7c3aed44",
    borderRadius: "8px",
    padding: "24px",
    position: "relative",
    boxShadow: "0 0 40px #7c3aed15",
  },
  hintHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
  },
  hintTag: {
    fontSize: "11px",
    letterSpacing: "2px",
    color: "#a78bfa",
    fontWeight: "700",
  },
  hintDiff: {
    fontSize: "11px",
    padding: "3px 10px",
    background: "#7c3aed22",
    border: "1px solid #7c3aed44",
    borderRadius: "20px",
    color: "#a78bfa",
  },
  hintText: {
    fontSize: "15px",
    lineHeight: "1.8",
    color: "#e2e8f0",
    margin: "0 0 16px 0",
    borderLeft: "3px solid #7c3aed",
    paddingLeft: "16px",
  },
  hintFooter: {
    fontSize: "12px",
    color: "#475569",
    margin: 0,
    fontStyle: "italic",
  },
  emptyHistory: {
    fontSize: "12px",
    color: "#334155",
    textAlign: "center",
    padding: "20px 0",
  },
  historyItem: {
    borderBottom: "1px solid #1e1e2e",
    padding: "12px 0",
    marginBottom: "4px",
  },
  historyDiff: {
    fontSize: "10px",
    color: "#7c3aed",
    letterSpacing: "1px",
    fontWeight: "700",
    marginBottom: "4px",
  },
  historyProblem: {
    fontSize: "12px",
    color: "#94a3b8",
    margin: "0 0 4px 0",
  },
  historyHint: {
    fontSize: "11px",
    color: "#475569",
    margin: 0,
    fontStyle: "italic",
  },
  tip: {
    fontSize: "12px",
    color: "#64748b",
    padding: "6px 0",
    borderBottom: "1px solid #0f0f1a",
    display: "flex",
    gap: "8px",
  },
  tipDot: { color: "#7c3aed", fontWeight: "bold" },
};
