import { useState } from 'react';
import PageTransition from './PageTransition.jsx';

export default function FirstVisitGate({ onComplete }) {
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');
  const [stage, setStage] = useState('question');

  const submit = (event) => {
    event.preventDefault();
    if (answer.trim() !== '2') {
      setError('Almost there. Mathematics Club entry starts with 2.');
      return;
    }

    setError('');
    setStage('eligible');
    localStorage.setItem('mobiusGatePassed', 'true');
    window.setTimeout(onComplete, 3800);
  };

  if (stage === 'eligible') {
    return <PageTransition phase="travelling" targetLabel="You are eligible" mode="grand" intro />;
  }

  return (
    <main className="first-gate">
      <div className="gate-symbols" aria-hidden="true">
        <span>∫</span><span>∂</span><span>∞</span><span>π</span><span>∑</span><span>dx</span>
      </div>
      <section className="gate-card">
        <p className="eyebrow">Mathematics Club IIIT Raichur</p>
        <h1>Eligibility Check</h1>
        <p className="gate-copy">Solve the first tiny proof to enter the Möbius dimension.</p>
        <form onSubmit={submit} className="gate-form">
          <label htmlFor="gate-answer">1 + 1 = ?</label>
          <input
            id="gate-answer"
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            inputMode="numeric"
            autoFocus
            placeholder="your answer"
            aria-describedby="gate-error"
          />
          {error && <p id="gate-error" className="gate-error">{error}</p>}
          <button className="cta" type="submit">Enter the strip</button>
        </form>
        <small>This appears only on your first visit.</small>
      </section>
    </main>
  );
}
