import { Link } from 'react-router-dom';

export function Section({ eyebrow, title, text, children, className = '' }) {
  return <section className={`section ${className}`}><div className="section-head"><span>{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>{children}</section>;
}

export function Card({ children, className = '' }) { return <article className={`card ${className}`}>{children}</article>; }

export function CTA({ to, children }) { return <Link className="cta" to={to}>{children}</Link>; }

export function Hero({ title, text, children }) {
  return <section className="hero"><div className="hero-text"><span className="eyebrow">Möbius mathematics interface</span><h1>{title}</h1><p>{text}</p><div className="hero-actions">{children}</div></div><div className="hero-orbit"><div className="formula-card">∫ knowledge dx</div><div className="formula-card ghost">d/dx curiosity</div><div className="ring ring-one"></div><div className="ring ring-two"></div></div></section>;
}
