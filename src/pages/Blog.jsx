import { Section, Card } from '../components/UI.jsx';
import { blogs } from '../data/siteData.js';
export default function Blog(){return <Section eyebrow="Math writing" title="Blog"><div className="grid">{blogs.map(b=><Card key={b.title}><span className="tag">{b.category}</span><h3>{b.title}</h3><p>{b.excerpt}</p><small>{b.date}</small><button className="mini-btn">Read more</button></Card>)}</div></Section>}
