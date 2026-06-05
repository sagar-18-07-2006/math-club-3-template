import MobiusScene from './MobiusScene.jsx';

const symbols = ['∫','∫∫','∮','∑','∂','∇','π','dx','d/dx','lim','∞','λ','θ','Δ','f′(x)','∭'];

export default function PageTransition({ phase, targetLabel, mode = 'grand', intro = false }) {
  if (phase === 'idle') return null;

  const isSimple = mode === 'simple';

  const phaseText = intro
    ? '∫ Gate solved — folding eligibility into the Möbius strip'
    : isSimple
      ? phase === 'integrating'
        ? '∫ Integrating route'
        : 'd/dx Differentiating details'
      : phase === 'integrating'
    ? '∫ Integrating the current page into one polygonal orbit'
    : phase === 'travelling'
      ? '∮ Polytron core running on the Möbius strip'
      : 'd/dx Differentiating the orbit into page details';

  const equation = intro
    ? '1 + 1 = 2 → Eligible for the Math Club dimension'
    : isSimple
      ? '∫ route dx → d/dx page'
      : phase === 'differentiating'
    ? 'd/dx [Möbius Knowledge] → Structured Details'
    : '∫ Webpage · dx → Polytron Möbius Core';

  return (
    <div className={`transition-layer polytron-layer ${phase} ${isSimple ? 'simple-transition' : 'grand-transition'} ${intro ? 'intro-transition' : ''}`}>
      <div className="mobile-strip"><span></span><span></span><span></span></div>
      {!isSimple && <MobiusScene active compact polytron />}
      <div className="math-rain transition-rain">
        {symbols.map((s, i) => <span key={i}>{s}</span>)}
      </div>
      <div className="poly-shards" aria-hidden="true">
        {Array.from({ length: isSimple ? 10 : 28 }).map((_, i) => <i key={i} style={{ '--i': i }} />)}
      </div>
      <div className="transition-copy">
        <p className="phase-label">{phaseText}</p>
        <h2>{targetLabel}</h2>
        <div className="equation-line">{equation}</div>
      </div>
      <div className="page-orb poly-orb">
        <span>{intro ? 'eligible' : isSimple ? 'route' : 'page'}</span>
        <b>{phase === 'differentiating' ? 'd/dx' : '∫'}</b>
      </div>
    </div>
  );
}
