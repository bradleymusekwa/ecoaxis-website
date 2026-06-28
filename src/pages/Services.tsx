import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Droplets, Wrench, Recycle, Leaf, Phone } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import QuoteModal from '../components/QuoteModal';

const services = [
  {
    slug: 'diesel-fuel', icon: <Droplets size={32} className="text-eco-lime" />, title: 'Diesel & Fuel Supply',
    tagline: 'Reliable bulk fuel delivery — when and where you need it.',
    desc: 'We supply diesel, petrol and industrial fuels in bulk to mining operations, construction sites, transport fleets and industrial facilities across South Africa. Our 24/7 emergency supply ensures your operations never face unplanned downtime.',
    features: ['Bulk diesel supply (site delivery)', 'Petrol and industrial fuel supply', 'Emergency fuel delivery — 24/7', 'On-site tank management support', 'Fleet refuelling solutions', 'Remote site delivery capability'],
    industries: ['Mining', 'Construction', 'Transport & Logistics', 'Agriculture', 'Manufacturing'],
    image: '/Diesel & Fuel Supply - file.jpg',
  },
  {
    slug: 'lubricants', icon: <Wrench size={32} className="text-eco-lime" />, title: 'Industrial Lubricants',
    tagline: 'Premium lubricants keeping your machinery running at peak performance.',
    desc: 'We supply a comprehensive range of industrial lubricants to keep heavy machinery, vehicles and equipment running at peak performance. From hydraulic fluids to engine oils, gear oils and greases — sourced and delivered to your site.',
    features: ['Hydraulic oils and fluids', 'Engine and motor oils', 'Gear oils and transmission fluids', 'Industrial greases', 'Specialty and synthetic lubricants', 'Heavy-duty machinery oils'],
    industries: ['Mining', 'Manufacturing', 'Construction', 'Transport', 'Engineering'],
    image:'/industrial-lubricants.png',
  },
  {
    slug: 'waste-management', icon: <Recycle size={32} className="text-eco-lime" />, title: 'Waste Management',
    tagline: 'Compliant industrial waste collection and responsible disposal.',
    desc: 'Our waste management services cover industrial waste collection, general waste removal, hazardous waste handling, site cleaning and full compliance documentation — keeping your site clean and your operations compliant.',
    features: ['Industrial waste collection', 'General waste removal and disposal', 'Hazardous waste handling', 'Site cleaning and clear-up services', 'Waste segregation and sorting', 'Compliance certificates and documentation'],
    industries: ['Construction', 'Manufacturing', 'Mining', 'Municipalities', 'Government'],
    image: '/Waste Management - file.jpg',
  },
  {
    slug: 'used-oil-disposal', icon: <Leaf size={32} className="text-eco-lime" />, title: 'Used Oil Collection & Disposal',
    tagline: 'Environmentally responsible used oil management — full compliance.',
    desc: 'Used engine oil and industrial lubricants are classified as hazardous waste under South African law. EcoAxis provides compliant collection, safe storage, certified transportation and responsible disposal — with full documentation.',
    features: ['Used oil and lubricant collection', 'Safe on-site storage solutions', 'Certified hazardous waste transport', 'Responsible disposal and re-refining', 'Environmental compliance certificates', 'Regular scheduled collection programmes'],
    industries: ['Transport & Logistics', 'Mining', 'Manufacturing', 'Municipalities', 'Workshops'],
    image: '/used-oil-disposal.jpg',
  },
];

const process = [
  { num: '01', title: 'Consult', desc: 'We discuss your operational needs, compliance requirements and service expectations.' },
  { num: '02', title: 'Plan', desc: 'A tailored service plan covering scope, scheduling, safety and environmental compliance.' },
  { num: '03', title: 'Execute', desc: 'Trained teams mobilise to deliver fuel, lubricants, waste collection or oil disposal on time.' },
  { num: '04', title: 'Document', desc: 'Full compliance documentation and reporting keeps your operations audit-ready.' },
];

export default function Services() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  return (
    <>
      <section className="page-hero">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute right-[5%] top-1/2 -translate-y-1/2 opacity-[0.07] hidden xl:block pointer-events-none">
          <img src="/mascot.png" alt="" aria="true" className="w-auto h-auto" />
        </div>
        <div className="max-w-6xl mx-auto px-5 md:px-10 relative z-10">
          <p className="eyebrow">What We Do</p>
          <h1 className="font-display text-[clamp(3rem,6vw,5.5rem)] font-black text-white uppercase leading-none tracking-tight mb-4">Our Services</h1>
          <p className="text-eco-mist text-lg font-light leading-relaxed max-w-2xl mb-8">Four specialised service lines delivering reliable, compliant industrial and environmental solutions across South Africa.</p>
          <div className="flex flex-wrap gap-3">
            {services.map((s) => (
              <a key={s.slug} href={`#${s.slug}`} className="text-xs font-bold tracking-wider text-eco-mist border border-eco-lime/25 bg-eco-lime/5 hover:bg-eco-lime/15 hover:border-eco-lime hover:text-eco-lime px-4 py-2 rounded-sm uppercase transition-all">
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {services.map((s, idx) => (
        <section key={s.slug} id={s.slug} className={`section-pad ${idx % 2 === 0 ? 'bg-eco-deepest' : 'bg-eco-forest'}`}>
          <div className="section-inner">
            <div className={`grid lg:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
              <ScrollReveal direction={idx % 2 === 0 ? 'left' : 'right'}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="service-icon">{s.icon}</div>
                  <span className="text-xs font-bold tracking-widest text-eco-lime uppercase border border-eco-lime/30 px-3 py-1 rounded-sm">Service {String(idx + 1).padStart(2, '0')}</span>
                </div>
                <h2 className="section-title mb-3">{s.title}</h2>
                <p className="text-eco-lime text-base font-medium mb-4 italic">{s.tagline}</p>
                <p className="text-eco-mist text-sm leading-relaxed mb-6">{s.desc}</p>
                <h4 className="font-display text-sm font-bold tracking-widest text-white uppercase mb-3">What's Included</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                  {s.features.map((f) => <div key={f} className="flex items-center gap-2 text-sm text-eco-mist"><div className="w-1.5 h-1.5 rounded-full bg-eco-lime flex-shrink-0" />{f}</div>)}
                </div>
                <h4 className="font-display text-sm font-bold tracking-widest text-white uppercase mb-3">Industries Served</h4>
                <div className="flex flex-wrap gap-2 mb-6">{s.industries.map((ind) => <span key={ind} className="tag-badge text-xs">{ind}</span>)}</div>
                <div className="flex gap-3">
                  <button onClick={() => { setSelectedService(s.title); setQuoteOpen(true); }} className="btn-primary">Get a Quote <ArrowRight size={14} /></button>
                  <Link to={`/services/${s.slug}`} className="btn-secondary">Full Details</Link>
                </div>
              </ScrollReveal>
              <ScrollReveal direction={idx % 2 === 0 ? 'right' : 'left'} className={idx % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                <div className="relative rounded-lg overflow-hidden">
                  <img src={s.image} alt={s.title} className="w-full h-72 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-eco-deepest/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="inline-flex items-center gap-2 bg-eco-lime text-eco-deepest text-xs font-black tracking-widest px-3 py-1.5 rounded-sm uppercase">{s.title}</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      ))}

      <section className="section-pad bg-eco-deepest">
        <div className="section-inner">
          <ScrollReveal><div className="text-center mb-12"><p className="eyebrow justify-center">How We Work</p><h2 className="section-title">Our Service Process</h2></div></ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {process.map((p, i) => (
              <ScrollReveal key={p.num} delay={i * 80}>
                <div className="bg-eco-forest border border-eco-lime/10 rounded-lg p-6 hover:border-eco-lime/30 transition-all duration-300">
                  <div className="font-display text-6xl font-black text-eco-lime/15 leading-none mb-3">{p.num}</div>
                  <h3 className="font-display text-xl font-bold text-eco-lime uppercase tracking-wide mb-2">{p.title}</h3>
                  <p className="text-eco-muted text-sm leading-relaxed">{p.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad text-center" style={{ background: 'linear-gradient(135deg, #0d2818 0%, #1a4a32 100%)' }}>
        <div className="max-w-2xl mx-auto px-5">
          <ScrollReveal>
            <p className="eyebrow justify-center">Ready to Order?</p>
            <h2 className="section-title mb-4">Request a Service Quote</h2>
            <p className="section-desc mx-auto mb-8">Tell us what you need and we'll provide a competitive, tailored quote within 2 business hours.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <button onClick={() => setQuoteOpen(true)} className="btn-primary">Get a Free Quote <ArrowRight size={14} /></button>
              <a href="tel:+27715178696" className="btn-secondary"><Phone size={14} />Call +27 71 517 8696</a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <QuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} preselectedService={selectedService} />
    </>
  );
}
