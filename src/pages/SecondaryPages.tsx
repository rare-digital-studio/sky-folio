import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, Mail, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { Shell } from '../components/Layout';
import { CTA, Eyebrow, LocationBand, PageHero, ReviewCard, SectionHead } from '../components/Common';
import { blogs, contact, doctors, images, reviews, treatments, whatsappBookingUrl } from '../data/siteData';

export function TreatmentsPage() {
  return <Shell><PageHero tag="OUR SERVICES" title="Complete care for every smile." copy="Explore our range of specialist dental services, thoughtfully designed around your needs."/><section className="section"><div className="container treatmentgrid allservices">{treatments.map((treatment,index)=><Link className="treatmentcard" to={`/treatments/${treatment[2]}`} key={treatment[0]}><span className="treatmentnum">{String(index+1).padStart(2,'0')}</span><span className="treatmenticon">✦</span><h3>{treatment[0]}</h3><p>{treatment[1]}</p><span className="cardlink">Learn more <ArrowUpRight size={15}/></span></Link>)}</div></section><CTA/></Shell>;
}

export function TreatmentDetailPage() {
  const slug = useLocation().pathname.split('/').pop();
  const treatment = treatments.find(item => item[2] === slug) || treatments[0];
  return <Shell><PageHero tag="DENTAL TREATMENTS" title={treatment[0]} copy={treatment[1]}/><section className="section detailsection"><div className="container detailgrid"><div><Eyebrow>PERSONALIZED DENTAL CARE</Eyebrow><h2>Expert care for a <em>healthier smile.</em></h2><p>At Sky Dental, we take time to understand your concerns, explain your options and create a treatment plan that suits your oral health needs. Our team combines clinical experience with modern dental technology and a gentle, patient-first approach.</p><h3>What you can expect</h3><ul className="checklist"><li><CheckCircle2/> A careful consultation and assessment</li><li><CheckCircle2/> Clear explanations of available treatment options</li><li><CheckCircle2/> A personalized plan based on your needs</li><li><CheckCircle2/> Follow-up guidance and ongoing care</li></ul><a href={whatsappBookingUrl} target="_blank" rel="noreferrer" className="btn btn-dark">Book a consultation <ArrowUpRight size={16}/></a></div><div className="detailimage"><img src={images.chair} alt="Dental care at Sky Dental"/><div className="imagecaption">Modern care. A gentler experience.</div></div></div></section><section className="section related"><div className="container"><SectionHead tag="EXPLORE MORE" title="Other dental services"/><div className="treatmentgrid">{treatments.filter(item => item[0] !== treatment[0]).slice(0,4).map(item=><Link className="treatmentcard" to={`/treatments/${item[2]}`} key={item[0]}><span className="treatmenticon">✦</span><h3>{item[0]}</h3><p>{item[1]}</p><span className="cardlink">Learn more <ArrowUpRight size={15}/></span></Link>)}</div></div></section><CTA/></Shell>;
}

export function TeamPage() {
  return <Shell><PageHero tag="OUR TEAM" title="Meet our specialists." copy="Hyderabad's multi-specialty dental team combines clinical expertise with a compassionate, patient-first approach."/><section className="section"><div className="container"><div className="doctorgrid teamfull">{doctors.map((doctor,index)=><article className="doctorcard" key={doctor[0]}><div className="doctorphoto"><img src={images.team[index] ?? (index === 0 ? images.doctor : images.clinic)} alt={doctor[0]}/><span>✦</span></div><h3>{doctor[0]}</h3><p>{doctor[1]}</p></article>)}</div></div></section><CTA/></Shell>;
}

export function AboutPage() {
  return <Shell><PageHero tag="ABOUT SKY DENTAL" title="A better dental experience starts here." copy="We believe every smile deserves thoughtful, expert care — delivered with kindness, clarity and modern dentistry."/><section className="section"><div className="container aboutgrid"><div className="aboutvisual"><img src={images.doctor} alt="Dental professional"/></div><div className="aboutcopy"><Eyebrow>OUR PHILOSOPHY</Eyebrow><h2>Excellence in dentistry, <em>led by care.</em></h2><p>At Sky Dental, we are passionate about dentistry and committed to creating healthier, happier smiles. We believe that oral health is an integral part of overall health and wellbeing, which is why our approach goes beyond just treating teeth. With a comprehensive approach to dental care, the latest advancements in dental technology, and a strong emphasis on pain-free, comfortable treatments, we strive to provide personalised care that caters to every patient’s unique needs. We take pride in creating a welcoming, stress-free environment where patients feel comfortable, confident and cared for. From preventive care to advanced dental procedures and complete smile rehabilitation, our goal is to make quality dental care accessible and reassuring, while building lasting relationships through compassion, expertise and a genuine passion for what we do.</p><p>From toddlers to seniors, we treat every patient like family with a gentle, pain-free approach. Our team provides care across preventive, restorative, cosmetic and specialist dentistry.</p><p>We believe in digital dentistry. With 3D scanning and modern clinical tools, we aim to make treatment more precise, efficient and comfortable.</p><Link to="/team" className="underlink">Meet our doctors <ArrowUpRight/></Link></div></div></section><section className="section softbg"><div className="container"><SectionHead tag="WHAT GUIDES US" title="The Sky Dental promise" center/><div className="promisegrid">{[['Patient first','Every decision begins with your comfort, concerns and goals.'],['Clear communication','We explain your options so you can make informed decisions.'],['Modern dentistry','Technology and thoughtful techniques support quality care.'],['Care for every age','Comprehensive dental services for the whole family.']].map(item=><div className="promisecard" key={item[0]}><ShieldCheck/><h3>{item[0]}</h3><p>{item[1]}</p></div>)}</div></div></section><CTA/></Shell>;
}

export function TestimonialsPage() {
  return <Shell><PageHero tag="PATIENT STORIES" title="Real experiences. Real smiles." copy="We're grateful to the families who trust Sky Dental with their oral health."/><section className="section"><div className="container reviewgrid reviewfull">{reviews.map(review=><ReviewCard review={review} key={review[0]}/>)}</div></section><CTA/></Shell>;
}

export function GalleryPage() {
  const pictures = [images.clinic, images.chair, images.smile, images.doctor, images.clinic, images.chair, images.smile, images.doctor];
  return <Shell><PageHero tag="CLINIC GALLERY" title="Inside Sky Dental." copy="Modern. Hygienic. Digital. A closer look at the spaces where we care for your smile."/><section className="section"><div className="container gallerygrid">{pictures.map((picture,index)=><div className={`galleryitem gallery${index+1}`} key={index}><img src={picture} alt={`Sky Dental clinic gallery ${index+1}`}/></div>)}</div></section><CTA/></Shell>;
}

export function ContactPage() {
  return <Shell><PageHero tag="CONTACT US" title="We're here to help." copy="Questions about a treatment or ready to schedule a visit? Get in touch with our team."/><section className="section"><div className="container contactgrid"><div><Eyebrow>GET IN TOUCH</Eyebrow><h2>Let's talk about <em>your smile.</em></h2><p>Reach out to the branch most convenient for you. Our team will be happy to help with appointments and general enquiries.</p><div className="contactitem"><Phone/><div><small>BODUPPAL — UNIT 1</small><a href={`tel:${contact.unit1Phone}`}>+91 73311 20919</a></div></div><div className="contactitem"><Phone/><div><small>SAIDABAD — UNIT 2</small><a href={`tel:${contact.unit2Phone}`}>+91 89775 08487</a></div></div><div className="contactitem"><Mail/><div><small>EMAIL</small><a href="mailto:theskydental@gmail.com">theskydental@gmail.com</a></div></div></div><div className="contactcards"><div className="locationcard"><span className="locno">UNIT 1 / BODUPPAL</span><h3>Boduppal Branch</h3><p>Boduppal Colony Rd, Hema Nagar Colony, Hema Nagar, Boduppal, Hyderabad, Telangana 500039.</p><a href="https://maps.google.com/?q=Boduppal+Colony+Rd+Hema+Nagar+Colony+Boduppal+Hyderabad+500039" target="_blank" rel="noreferrer">Get directions <ArrowUpRight/></a></div><div className="locationcard"><span className="locno">UNIT 2 / SAIDABAD</span><h3>Saidabad Branch</h3><p>Mahendarkars house, Saroornagar, Singareni Colony, Saroor Nagar West, Hyderabad, Telangana 500059.</p><a href="https://maps.google.com/?q=Mahendarkars+house+Saroornagar+Singareni+Colony+Saroor+Nagar+West+Hyderabad+500059" target="_blank" rel="noreferrer">Get directions <ArrowUpRight/></a></div></div></div></section><LocationBand/></Shell>;
}

export function AppointmentPage() {
  return <Shell>
    <PageHero tag="BOOK AN APPOINTMENT" title="Let's find a time for your smile." copy="Choose your preferred clinic to start a WhatsApp conversation with our team."/>
    <section className="section">
      <div className="container">
        <div className="sectionhead">
          <Eyebrow>WE LOOK FORWARD TO MEETING YOU</Eyebrow>
          <h2>Message your preferred <em>Sky Dental unit.</em></h2>
          <p>Our team will help you find an appointment time. Sunday visits are available by appointment.</p>
        </div>
        <div className="locationcards appointmentchoices">
          <div className="locationcard">
            <span className="locno">WHATSAPP APPOINTMENTS</span>
            <h3>Message Sky Dental</h3>
            <p>Message our team to request an appointment. Monday–Saturday: 10:00 AM–2:00 PM and 5:00 PM–9:00 PM. Sunday by appointment.</p>
            <a href={whatsappBookingUrl} target="_blank" rel="noreferrer" aria-label="Book an appointment with Sky Dental on WhatsApp">
              <MessageCircle size={16}/> Continue on WhatsApp <ArrowUpRight size={15}/>
            </a>
            <a href={`tel:${contact.unit2Phone}`}><Phone size={15}/> +91 89775 08487</a>
          </div>
        </div>
      </div>
    </section>
  </Shell>;
}
