import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import { contact, whatsappBookingUrl } from '../data/siteData';

export function Eyebrow({children}: {children: ReactNode}) {
  return <div className="eyebrow"><span/> {children}</div>;
}

export function SectionHead({tag, title, copy, center=false}: {tag: string; title: string; copy?: string; center?: boolean}) {
  return <div className={`sectionhead ${center ? 'center' : ''}`}><Eyebrow>{tag}</Eyebrow><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
}

export function PageHero({tag, title, copy}: {tag: string; title: string; copy: string}) {
  return <section className="pagehero"><div className="container"><Eyebrow>{tag}</Eyebrow><h1>{title}</h1><p>{copy}</p><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>{tag}</span></div></div></section>;
}

export function LocationBand() {
  return <section className="locationband"><div className="container">
    <div className="locationhead"><Eyebrow>VISIT SKY DENTAL</Eyebrow><h2>Good care, <em>close to home.</em></h2><p>Two convenient locations in Hyderabad. Open Monday to Saturday, with Sunday visits by appointment.</p></div>
    <div className="locationcards"><div className="locationcard"><span className="locno">UNIT 1 / BODUPPAL</span><h3>Boduppal</h3><p>Boduppal Colony Rd, Hema Nagar Colony, Hema Nagar, Boduppal, Hyderabad, Telangana 500039.</p><a href={`tel:${contact.unit1Phone}`}><Phone size={15}/> +91 73311 20919</a><a href="https://maps.google.com/?q=Boduppal+Colony+Rd+Hema+Nagar+Colony+Boduppal+Hyderabad+500039" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={15}/></a></div>
      <div className="locationcard"><span className="locno">UNIT 2 / SAIDABAD</span><h3>Saidabad</h3><p>Mahendarkars house, Saroornagar, Singareni Colony, Saroor Nagar West, Hyderabad, Telangana 500059.</p><a href={`tel:${contact.unit2Phone}`}><Phone size={15}/> +91 89775 08487</a><a href="https://maps.google.com/?q=Mahendarkars+house+Saroornagar+Singareni+Colony+Saroor+Nagar+West+Hyderabad+500059" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={15}/></a></div></div>
  </div></section>;
}

export function CTA() {
  return <section className="ctasection"><div className="container ctainner"><div><Eyebrow>LET'S TAKE CARE OF YOUR SMILE</Eyebrow><h2>Ready for a healthier, <em>happier smile?</em></h2><p>Our team is here to help you take the next step.</p></div><a href={whatsappBookingUrl} target="_blank" rel="noreferrer" className="btn btn-lime">Book an appointment <ArrowUpRight size={16}/></a></div></section>;
}

export function ReviewCard({review}: {review: string[]}) {
  return <article className="reviewcard"><div className="stars">★★★★★</div><p>“{review[2]}”</p><div className="reviewauthor"><span>{review[0].split(' ').map(s => s[0]).slice(0,2).join('')}</span><div><b>{review[0]}</b><small>{review[1]}</small></div></div></article>;
}
