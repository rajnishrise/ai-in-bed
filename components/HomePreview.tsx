/**
 * Home page "what to expect" preview: a drawn phone that loops through the
 * three things a night on AI in Bed involves: swiping a lesson card, answering
 * a quick check and playing with a lab. Pure HTML + CSS (no JS, no video), so
 * it costs a few KB and follows the night/morning theme. Respects
 * prefers-reduced-motion by showing the first scene still.
 */
const steps = [
  { n: "01", title: "Swipe through a lesson", text: "One idea per card, with a drawing. About ten minutes a night." },
  { n: "02", title: "Answer a quick check", text: "Tap an answer and see why. It comes back later so it sticks." },
  { n: "03", title: "Play with a lab", text: "Drag a slider and watch the idea move, right in your browser." },
];

export function HomePreview() {
  return (
    <section className="wrap section hp" aria-labelledby="hp-title">
      <div className="hp-copy">
        <p className="kicker">What to expect</p>
        <h2 id="hp-title" className="section-title">
          A night on AI in Bed
        </h2>
        <ol className="hp-steps">
          {steps.map((s, i) => (
            <li key={s.n} className={`hp-step hp-s${i + 1}`}>
              <span className="hp-n">{s.n}</span>
              <span>
                <strong>{s.title}</strong>
                <span className="muted">{s.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="hp-phone" role="img" aria-label="Animated preview: a lesson card swipes up, a quiz answer is tapped and turns correct, then a slider in a lab changes a chart.">
        <div className="hp-screen" aria-hidden>
          <div className="hp-bar">
            <span className="hp-dots">
              <i className="hp-d1" />
              <i className="hp-d2" />
              <i className="hp-d3" />
            </span>
            <span className="hp-moon" />
          </div>

          {/* Scene 1: lesson cards */}
          <div className="hp-scene hp-sc1">
            <div className="hp-card hp-card-a">
              <div className="hp-art">
                <svg viewBox="0 0 120 60" fill="none" strokeWidth="1.6" strokeLinecap="round">
                  <circle cx="60" cy="30" r="22" />
                  <circle cx="60" cy="30" r="14" />
                  <circle cx="60" cy="30" r="6" className="hp-fill" />
                  <circle cx="22" cy="14" r="1.4" className="hp-fill" />
                  <circle cx="98" cy="46" r="1.4" className="hp-fill" />
                </svg>
              </div>
              <span className="hp-k">What is AI, really?</span>
              <span className="hp-h">Machine learning</span>
              <span className="hp-line" />
              <span className="hp-line" />
              <span className="hp-line" />
              <span className="hp-line hp-short" />
              <span className="hp-gap" />
              <span className="hp-line" />
              <span className="hp-line hp-short" />
              <span className="hp-explain">✦ Explain this</span>
            </div>
            <div className="hp-card hp-card-b">
              <div className="hp-art">
                <svg viewBox="0 0 120 60" fill="none" strokeWidth="1.6" strokeLinecap="round">
                  <circle cx="20" cy="30" r="5" />
                  <circle cx="60" cy="14" r="5" />
                  <circle cx="60" cy="46" r="5" />
                  <circle cx="100" cy="30" r="5" className="hp-fill" />
                  <path d="M25 30L55 14M25 30L55 46M65 14L95 30M65 46L95 30" />
                </svg>
              </div>
              <span className="hp-k">What is AI, really?</span>
              <span className="hp-h">Deep learning</span>
              <span className="hp-line" />
              <span className="hp-line" />
              <span className="hp-line hp-short" />
            </div>
            <span className="hp-hint">Swipe up</span>
          </div>

          {/* Scene 2: quick check */}
          <div className="hp-scene hp-sc2">
            <span className="hp-k">Quick check</span>
            <span className="hp-q">A chatbot writes its reply by…</span>
            <span className="hp-opt">Looking up a stored answer</span>
            <span className="hp-opt hp-right">
              Predicting one token at a time <b>✓</b>
            </span>
            <span className="hp-opt">Searching the web every time</span>
            <span className="hp-why">Right. It guesses the next token, adds it, and repeats.</span>
            <span className="hp-tap" />
          </div>

          {/* Scene 3: lab */}
          <div className="hp-scene hp-sc3">
            <span className="hp-k">Lab · Temperature</span>
            <span className="hp-q">Next word after “Once upon a…”</span>
            <div className="hp-bars">
              <span className="hp-b hp-b1">
                <i />
                <em>time</em>
              </span>
              <span className="hp-b hp-b2">
                <i />
                <em>night</em>
              </span>
              <span className="hp-b hp-b3">
                <i />
                <em>dream</em>
              </span>
              <span className="hp-b hp-b4">
                <i />
                <em>moon</em>
              </span>
            </div>
            <div className="hp-slider">
              <span className="hp-track" />
              <span className="hp-knob" />
            </div>
            <span className="hp-scale">
              <span>Safe</span>
              <span>Creative</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
