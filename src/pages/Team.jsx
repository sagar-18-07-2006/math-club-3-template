import { Link } from 'react-router-dom';
import { Section, Card } from '../components/UI.jsx';
import { teams } from '../data/siteData.js';
export default function Team(){return <Section eyebrow="Club topology" title="Teams" text="Every team is a different coordinate patch on the same Möbius surface."><div className="grid">{teams.map(t=><Card key={t.id} className="team-card"><div className="team-icon">{t.icon}</div><h3>{t.title}</h3><p>{t.description}</p><small>{t.count} members / roles</small><Link className="cta" to={t.href}>Open team</Link></Card>)}</div></Section>}
