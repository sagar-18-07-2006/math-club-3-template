import { Section, Card } from '../components/UI.jsx';
import { events } from '../data/siteData.js';
function EventList({ type }) { return <div className="grid">{events.filter(e => e.type === type).map(e => <Card key={e.title}><div className="image-ph">∮</div><span className="tag">{e.tag}</span><h3>{e.title}</h3><p>{e.description}</p><small>{e.date}</small><button className="mini-btn">Details</button></Card>)}</div>; }
export default function Events(){return <><Section eyebrow="Integrals of activity" title="Upcoming Events" text="Events where students gather to solve, discuss, and celebrate mathematics."><EventList type="upcoming" /></Section><Section eyebrow="Completed orbit" title="Completed Events"><EventList type="completed" /></Section></>}
