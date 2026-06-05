import { Section, Card } from '../components/UI.jsx';
import { problems } from '../data/siteData.js';
export default function Problems(){return <Section eyebrow="Weekly differentials" title="Weekly Problems" text="Each problem is a small derivative of curiosity from the larger integral of mathematics."><div className="grid">{problems.map(p => <Card key={p.title}><span className="tag">{p.topic}</span><h3>{p.title}</h3><p>{p.description}</p><div className="meta"><span>{p.difficulty}</span><span>{p.status}</span><span>{p.solvers} solvers</span></div></Card>)}</div></Section>}
