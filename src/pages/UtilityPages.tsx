import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Shell } from '../components/Layout';
import { CTA, LocationBand, PageHero } from '../components/Common';

export function FAQPage() {
  const [active,setActive] = useState<number|null>(0);
  const faqs = [
    ['Where are Sky Dental clinics located?','Unit 1 is on Boduppal Colony Rd, Hema Nagar Colony, Hema Nagar, Boduppal, Hyderabad, Telangana 500039. Unit 2 is at Mahendarkars house, Saroornagar, Singareni Colony, Saroor Nagar West, Hyderabad, Telangana 500059.'],
    ['What are your clinic opening hours?','Monday to Saturday: 10:00 AM–2:00 PM and 5:00 PM–9:00 PM. Sunday visits are available by appointment.'],
    ['How can I book an appointment?','You can use the appointment request form on this website or call Unit 1 (Boduppal) at +91 73311 20919 or Unit 2 (Saidabad) at +91 89775 08487.'],
    ['Do you provide Invisalign and clear aligners?','Yes. Sky Dental lists Invisalign and clear aligner treatment among its specialist services. A consultation can help assess suitability.'],
    ['Do you offer dental care for children?','Yes. Pediatric dentistry is among the services offered, with care intended for children and families.'],
    ['What treatments are available?','Services include root canal and re-root canal treatments, crowns and bridges, smile makeovers and designing, veneers, teeth whitening, dental implants, full mouth rehabilitation, dentures, gum surgeries, laser treatments, wisdom teeth removals, braces, invisible aligners, Invisalign, paediatric dentistry, and dental radiology and diagnostics.']
  ];
  return <Shell><PageHero tag="HELP CENTER" title="Frequently asked questions." copy="A few helpful answers before your visit to Sky Dental."/><section className="section"><div className="container faqwrap">{faqs.map((faq,index)=><div className="faqitem" key={faq[0]}><button onClick={()=>setActive(active === index ? null : index)}><span>{faq[0]}</span><span>{active === index ? '−' : '+'}</span></button>{active === index && <p>{faq[1]}</p>}</div>)}</div></section><CTA/></Shell>;
}

export function LocationPage() {
  return <Shell><PageHero tag="OUR LOCATIONS" title="Two clinics. One caring team." copy="Find the Sky Dental branch that works best for you."/><LocationBand/><CTA/></Shell>;
}

export function LegalPage({title}: {title: string}) {
  return <Shell><PageHero tag="INFORMATION" title={title} copy="Information about using the Sky Dental website."/><section className="section"><div className="container article"><p>This demonstration website is an independent frontend recreation. For official policies, terms, privacy and accessibility information, please refer to the current documents published by Sky Dental.</p><p>Information on this site is provided for general awareness and does not replace professional dental advice, diagnosis or treatment. Please contact a qualified dental professional for advice about your oral health.</p></div></section></Shell>;
}

export function NotFoundPage() {
  return <Shell><PageHero tag="404" title="This page isn't here." copy="The page may have moved. Explore our services or return to the homepage."/><section className="section center"><Link to="/" className="btn btn-dark">Back to home <ArrowRight/></Link></section></Shell>;
}
