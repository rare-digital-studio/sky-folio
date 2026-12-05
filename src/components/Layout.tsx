import { useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown, Facebook, Instagram, Menu, Phone, MapPin, X } from 'lucide-react';
import { contact, treatments, whatsappBookingUrl } from '../data/siteData';

function Brand({ light = false }: { light?: boolean }) {
  return <Link to="/" className={light ? 'brand light' : 'brand'} aria-label="Sky Dental Wellness Centre home">
    <img
      className="brand-logo"
      src="/sky-dental-logo.png"
      alt="The Sky Dental Wellness Centre"
    />
  </Link>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  useLocation();
  return <>
    <div className="topbar"><div className="container topinner"><span>Boduppal: <a href={`tel:${contact.unit1Phone}`}>+91 73311 20919</a><i/> Saidabad: <a href={`tel:${contact.unit2Phone}`}>+91 89775 08487</a></span><a href={whatsappBookingUrl} target="_blank" rel="noreferrer" className="topbook">Book Appointment <ArrowUpRight size={14}/></a></div></div>
    <header className="header"><div className="container navwrap"><Brand/><button className="mobiletoggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button><nav className={open ? 'nav open' : 'nav'}>
      <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
      <div className="navdrop" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}><button onClick={() => setDrop(!drop)}>Treatments <ChevronDown size={14}/></button>{drop && <div className="dropdown">{treatments.map(t => <Link key={t[0]} to={`/treatments/${t[2]}`} onClick={() => {setDrop(false); setOpen(false)}}>{t[0]}</Link>)}<Link to="/treatments">All Treatments <ArrowRight size={14}/></Link></div>}</div>
      <NavLink to="/team" onClick={() => setOpen(false)}>Our Team</NavLink><NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink><NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink><a href={whatsappBookingUrl} target="_blank" rel="noreferrer" className="btn btn-dark navcta" onClick={() => setOpen(false)}>Book an appointment <ArrowUpRight size={15}/></a>
    </nav></div></header>
  </>;
}

export function Footer() {
  return <footer className="footer"><div className="container"><div className="footergrid">
    <div className="footbrand"><Brand light/><p>Comprehensive family dental care in Boduppal and Saidabad. Comfortable treatments, advanced technology, lifelong smiles.</p><div className="social"><a href="#instagram"><Instagram/></a><a href="#facebook"><Facebook/></a></div></div>
    <div><h4>Explore</h4><Link to="/about">About us</Link><Link to="/team">Our doctors</Link><Link to="/treatments">All treatments</Link><Link to="/testimonials">Testimonials</Link><Link to="/gallery">Clinic gallery</Link></div>
    <div><h4>Contact us</h4><a href="mailto:theskydental@gmail.com">theskydental@gmail.com</a><a href={`tel:${contact.unit1Phone}`}>Boduppal: +91 73311 20919</a><a href={`tel:${contact.unit2Phone}`}>Saidabad: +91 89775 08487</a><p><MapPin size={15}/> Boduppal: Unit 1, Boduppal Colony Rd, Hema Nagar Colony, Hema Nagar, Boduppal, Hyderabad, Telangana 500039.</p><p><MapPin size={15}/> Saidabad: Unit 2, Mahendarkars house, Saroornagar, Singareni Colony, Saroor Nagar West, Hyderabad, Telangana 500059.</p></div>
    <div><h4>Opening hours</h4><p>Monday – Saturday<br/><b>10:00 AM – 2:00 PM<br/>5:00 PM – 9:00 PM</b></p><p>Sunday<br/><b>By appointment</b></p><a href={whatsappBookingUrl} target="_blank" rel="noreferrer" className="btn btn-lime">Schedule a visit <ArrowUpRight size={15}/></a></div>
  </div><div className="copyright"><span>© Sky Dental 2026. All rights reserved.</span><span><Link to="/terms">Terms & Conditions</Link><Link to="/privacy">Privacy Policy</Link><Link to="/accessibility">Accessibility</Link></span></div></div></footer>;
}

export function Shell({children}: {children: ReactNode}) {
  return <><Header/>{children}<Footer/><a className="floatingcall" href={`tel:${contact.unit1Phone}`} aria-label="Call Sky Dental"><Phone size={18}/></a></>;
}
