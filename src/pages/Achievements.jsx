import { Section, Card } from '../components/UI.jsx';
import { achievements } from '../data/siteData.js';
export default function Achievements(){return <Section eyebrow="Milestones" title="Achievements"><div className="grid">{achievements.map(a=><Card key={a.title}><div className="image-ph">∇</div><span className="tag">{a.category} · {a.year}</span><h3>{a.title}</h3><p>{a.description}</p><small>{a.name} · {a.team}</small></Card>)}</div></Section>}
