import MobiusScene from '../components/MobiusScene.jsx';
import { Hero, Section, Card, CTA } from '../components/UI.jsx';
import { stats, events, problems, leaderboard, teams, magazines, achievements } from '../data/siteData.js';

export default function Home() {
  const upcoming = events.filter(e => e.type === 'upcoming');
  return <>
    <section className="home-stage">
      <MobiusScene />
      <Hero title="A mathematics club website folded like a Möbius strip." text="Every page transition integrates the current view into a circular object, travels across a one-sided surface, then differentiates into fresh club content.">
        <CTA to="/events">Explore Events</CTA><CTA to="/problems">Weekly Problems</CTA>
      </Hero>
    </section>
    <Section eyebrow="Club constants" title="Numbers that define our orbit">
      <div className="stats-grid">{stats.map(s => <Card key={s.label}><b>{s.value}</b><span>{s.label}</span></Card>)}</div>
    </Section>
    <Section eyebrow="Upcoming" title="Events approaching the next turn">
      <div className="grid preview-limited">{upcoming.map(e => <Card key={e.title}><span className="tag">{e.tag}</span><h3>{e.title}</h3><p>{e.description}</p><small>{e.date}</small></Card>)}</div>
      <CTA to="/events">View all events</CTA>
    </Section>
    <Section eyebrow="Problems" title="Weekly challenges">
      <div className="grid">{problems.slice(0,3).map(p => <Card key={p.title}><span className="tag">{p.topic}</span><h3>{p.title}</h3><p>{p.description}</p><small>{p.difficulty} · {p.solvers} solvers</small></Card>)}</div>
      <CTA to="/problems">View all problems</CTA>
    </Section>
    <Section eyebrow="Leaderboard" title="Top performers">
      <div className="leader-mini">{leaderboard.slice(0,4).map(p => <Card key={p.rank} className="rank-card"><b>#{p.rank}</b><h3>{p.name}</h3><p>{p.points} pts · {p.solved} solved</p></Card>)}</div>
      <CTA to="/leaderboard">View full leaderboard</CTA>
    </Section>
    <Section eyebrow="Showcase" title="Magazine, achievements, and team">
      <div className="grid three"><Card><h3>{magazines[0].title}</h3><p>{magazines[0].description}</p><CTA to="/magazine">Open magazine</CTA></Card><Card><h3>{achievements[0].title}</h3><p>{achievements[0].description}</p><CTA to="/achievements">See achievements</CTA></Card><Card><h3>{teams[0].title}</h3><p>{teams[0].description}</p><CTA to="/team">Meet team</CTA></Card></div>
    </Section>
  </>;
}
