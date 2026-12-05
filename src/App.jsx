import { useState } from 'react';

function App() {
  const [clicks, setClicks] = useState(0);

  return (
    <main className="page">
      <section className="card">
        <p className="eyebrow">YOUR FIRST CONTAINER APP</p>
        <h1>React + Docker</h1>
        <p className="intro">
          A tiny React project to help you practice building and running an app
          with Docker.
        </p>

        <div className="counter">
          <span className="counter-label">Button clicks</span>
          <strong aria-live="polite">{clicks}</strong>
          <button type="button" onClick={() => setClicks((count) => count + 1)}>
            Click me
          </button>
        </div>

        <p className="tip">
          Try changing this text, then rebuild the container with{' '}
          <code>docker compose up --build</code>.
        </p>
      </section>
    </main>
  );
}

export default App;
