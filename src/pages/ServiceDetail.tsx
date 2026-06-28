import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowRight, CheckCircle, Phone, HelpCircle, ChevronDown } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import QuoteModal from '../components/QuoteModal';

type ServiceData = {
  title: string; tagline: string; hero: string; overview: string;
  benefits: string[]; process: { step: string; desc: string }[];
  industries: string[]; faqs: { q: string; a: string }[]; image: string;
};

const serviceData: Record<string, ServiceData> = {
  'diesel-fuel': {
    title: 'Diesel & Fuel Supply', tagline: 'Reliable bulk fuel delivery for industrial South Africa',
    hero: 'Keep your equipment running with dependable diesel and fuel delivery — available 24/7 for emergencies.',
    overview: 'EcoAxis supplies diesel, petrol and industrial fuels to mining operations, construction sites, transport fleets and industrial facilities across South Africa. We offer bulk delivery, on-site dispensing solutions, and 24/7 emergency fuel supply.',
    benefits: ['Never experience operational downtime due to fuel shortages', '24/7 emergency supply keeps critical operations running', 'Competitive bulk pricing with reliable delivery schedules', 'Full delivery documentation for compliance and auditing', 'Experienced drivers and safe delivery equipment', 'Multiple fuel types available — diesel, petrol, industrial fuels'],
    process: [{ step: 'Consultation', desc: 'We assess your fuel consumption, delivery schedule and site access requirements.' }, { step: 'Agreement', desc: 'We agree on pricing, delivery frequency, quantities and emergency response protocols.' }, { step: 'Scheduled Delivery', desc: 'Our fleet delivers to your site on schedule — with full delivery documentation.' }, { step: 'Emergency Response', desc: 'For emergencies, contact us any time 24/7 — we mobilise as fast as possible.' }],
    industries: ['Mining', 'Construction', 'Transport & Logistics', 'Agriculture', 'Manufacturing', 'Power Generation'],
    faqs: [{ q: 'Do you deliver to remote mining sites?', a: 'Yes. Our fleet is equipped to reach remote and off-road sites. We assess access requirements during consultation.' }, { q: 'What is your minimum delivery quantity?', a: 'We serve both large bulk orders and smaller quantities. Contact us to discuss your specific volume requirements.' }, { q: 'Is 24/7 emergency fuel supply available?', a: 'Yes. We maintain emergency fuel supply capability around the clock.' }, { q: 'Do you provide delivery documentation?', a: 'Yes. All deliveries include full documentation suitable for compliance and auditing requirements.' }, { q: 'What fuel types do you supply?', a: 'We supply diesel (50ppm and 500ppm), petrol and various industrial fuels.' }],
    image: '/Diesel & Fuel Supply - file.jpg',
  },
  'lubricants': {
    title: 'Industrial Lubricants', tagline: 'Premium industrial lubricants for peak machinery performance',
    hero: 'Keep your heavy machinery and equipment performing at its best with our comprehensive range of industrial lubricants.',
    overview: 'EcoAxis supplies a comprehensive range of lubricants — from hydraulic fluids and engine oils to gear oils, greases and specialty lubricants — sourced from reputable suppliers and delivered to your site.',
    benefits: ['Extended machinery lifespan through proper lubrication', 'Reduced maintenance costs and unplanned downtime', 'Expert advice on the right lubricant for each application', 'Wide range covering hydraulic, engine, gear and specialty products', 'Competitive pricing with bulk supply options', 'Full product documentation and safety data sheets'],
    process: [{ step: 'Assessment', desc: 'We review your machinery specifications and recommend the correct lubricant grades and types.' }, { step: 'Sourcing', desc: 'We source your required lubricants from reputable suppliers ensuring quality and compliance.' }, { step: 'Delivery', desc: 'Lubricants are delivered to your site in appropriate containers with full product documentation.' }, { step: 'Support', desc: 'Ongoing supply and technical support to ensure optimal lubrication performance.' }],
    industries: ['Mining', 'Manufacturing', 'Construction', 'Transport', 'Engineering', 'Power Generation'],
    faqs: [{ q: 'Do you supply brand-name lubricants?', a: 'Yes. We source from reputable suppliers and can supply various brands.' }, { q: 'Can you advise on the right lubricant for our machinery?', a: 'Yes. Our team can review your machinery specifications and recommend appropriate lubricants.' }, { q: 'Do you supply lubricants in bulk?', a: 'Yes. We supply in various pack sizes from small drums to bulk quantities.' }, { q: 'Are safety data sheets available?', a: 'Yes. We provide full product documentation including safety data sheets with all supplies.' }, { q: 'Do you deliver to site?', a: 'Yes. We deliver lubricants directly to your site, mine or facility as required.' }],
    image: '/industrial-lubricants.png',
  },
  'waste-management': {
    title: 'Waste Management', tagline: 'Compliant industrial waste collection and responsible disposal',
    hero: 'Keep your site clean and compliant with our comprehensive industrial waste management services.',
    overview: 'EcoAxis provides comprehensive waste management services covering general waste collection, industrial waste removal, hazardous waste handling, site cleaning, waste segregation and full compliance documentation.',
    benefits: ['Full regulatory compliance with SA waste management laws', 'Comprehensive documentation for audits and reporting', 'Proper waste segregation maximising recycling and recovery', 'Safe handling of hazardous and industrial waste streams', 'Regular scheduled collection or on-call removal', 'Professional, uniformed service teams'],
    process: [{ step: 'Site Assessment', desc: 'We assess your site, waste streams, volumes and compliance requirements.' }, { step: 'Waste Plan', desc: 'A tailored waste management plan covering collection, segregation and disposal methods.' }, { step: 'Collection', desc: 'Regular or on-call waste collection with proper handling and transportation.' }, { step: 'Disposal & Documentation', desc: 'Responsible disposal with full compliance certificates and documentation.' }],
    industries: ['Construction', 'Manufacturing', 'Mining', 'Municipalities', 'Government', 'Retail & Commercial'],
    faqs: [{ q: 'Do you handle hazardous waste?', a: 'Yes. We are equipped to handle and transport classified hazardous industrial waste streams.' }, { q: 'Can you provide regular scheduled collections?', a: 'Yes. We set up scheduled collection programmes tailored to your site requirements.' }, { q: 'Do you provide compliance certificates?', a: 'Yes. All waste management services include full compliance documentation.' }, { q: 'Do you service construction sites?', a: 'Yes. Construction site waste management is one of our core service areas.' }, { q: 'What areas do you cover?', a: 'We operate nationally from our Makushu base, covering all major industrial provinces.' }],
    image: '/Waste Management - file.jpg',
  },
  'used-oil-disposal': {
    title: 'Used Oil Collection & Disposal', tagline: "Safe, compliant used oil management protecting South Africa's environment",
    hero: "Used engine oil and industrial lubricants are hazardous. Let EcoAxis handle collection, transport and compliant disposal.",
    overview: "Under South African law, used engine oil and lubricants are classified as hazardous waste. EcoAxis provides a complete used oil management solution — from on-site collection and safe storage to certified transport and compliant disposal — with full documentation.",
    benefits: ['Full legal compliance — no risk of fines or penalties', 'Protects soil, water and ecosystems from contamination', 'Complete documentation for environmental audits', 'Regular scheduled collection available', 'Safe certified transportation by trained staff', "Supports South Africa's used oil recycling industry"],
    process: [{ step: 'Collection Setup', desc: 'We establish appropriate on-site collection containers and spill prevention measures.' }, { step: 'Scheduled Collection', desc: 'Regular collection of used oils on agreed schedule — we come to you.' }, { step: 'Transport', desc: 'Certified hazardous waste transport by trained staff with proper manifests.' }, { step: 'Compliant Disposal', desc: 'Used oil is sent for re-refining or disposal via approved facilities with full documentation.' }],
    industries: ['Transport & Logistics', 'Mining', 'Manufacturing', 'Municipalities', 'Workshops & Garages', 'Construction'],
    faqs: [{ q: 'Is it illegal to dump used oil in South Africa?', a: 'Yes. Used oil is classified as hazardous waste under SA law. Illegal dumping carries significant penalties.' }, { q: 'How often will you collect from our site?', a: 'Collection frequency depends on your volume. We can set up weekly, fortnightly or monthly collections.' }, { q: 'What documentation do you provide?', a: 'We provide waste manifests, hazardous waste transport permits and disposal certificates.' }, { q: 'Do you supply collection containers?', a: 'Yes. We can advise on and supply appropriate used oil collection containers for your site.' }, { q: "What happens to the used oil you collect?", a: 'Used oil is sent to approved re-refining or disposal facilities where possible.' }],
    image: '/used-oil-disposal.jpg',
  },
};

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  if (!slug || !serviceData[slug]) return <Navigate to="/services" replace />;
  const s = serviceData[slug];

  return (
    <>
      <section className="page-hero">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute right-[5%] top-1/2 -translate-y-1/2 opacity-[0.07] hidden xl:block pointer-events-none">
          <img src="/mascot.png" alt="" aria="true" className="w-auto h-auto" />
        </div>
        <div className="max-w-6xl mx-auto px-5 md:px-10 relative z-10">
          <Link to="/services" className="inline-flex items-center gap-1.5 text-eco-lime text-xs font-bold tracking-widest uppercase mb-4 hover:underline">← Back to Services</Link>
          <p className="eyebrow">Our Services</p>
          <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-black text-white uppercase leading-none tracking-tight mb-4">{s.title}</h1>
          <p className="text-eco-mist text-lg font-light leading-relaxed max-w-2xl mb-8">{s.hero}</p>
          <div className="flex gap-3">
            <button onClick={() => setQuoteOpen(true)} className="btn-primary">Get a Quote <ArrowRight size={14} /></button>
            <a href="tel:+27715178696" className="btn-secondary"><Phone size={14} />Call Us</a>
          </div>
        </div>
      </section>

      <section className="section-pad bg-eco-deepest">
        <div className="section-inner">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <p className="eyebrow">Overview</p>
              <h2 className="section-title mb-5">{s.tagline}</h2>
              <p className="text-eco-mist text-base leading-relaxed">{s.overview}</p>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <img src={s.image} alt={s.title} className="rounded-lg w-full h-72 object-cover" />
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-eco-forest">
        <div className="section-inner">
          <ScrollReveal><p className="eyebrow">Why Choose This Service</p><h2 className="section-title mb-8">Key Benefits</h2></ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {s.benefits.map((b, i) => (
              <ScrollReveal key={i} delay={i * 60}>
                <div className="card-dark flex items-start gap-3"><CheckCircle size={18} className="text-eco-lime mt-0.5 flex-shrink-0" /><p className="text-eco-mist text-sm leading-relaxed">{b}</p></div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-eco-deepest">
        <div className="section-inner">
          <ScrollReveal><p className="eyebrow">How It Works</p><h2 className="section-title mb-8">Our Service Process</h2></ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {s.process.map((p, i) => (
              <ScrollReveal key={i} delay={i * 70}>
                <div className="bg-eco-forest border border-eco-lime/10 rounded-lg p-6 hover:border-eco-lime/30 transition-all duration-300">
                  <div className="font-display text-5xl font-black text-eco-lime/15 leading-none mb-3">{String(i + 1).padStart(2, '0')}</div>
                  <h3 className="font-display text-lg font-bold text-eco-lime uppercase tracking-wide mb-2">{p.step}</h3>
                  <p className="text-eco-muted text-sm leading-relaxed">{p.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-eco-forest">
        <div className="section-inner">
          <ScrollReveal><p className="eyebrow">Who We Serve</p><h2 className="section-title mb-6">Industries Served</h2></ScrollReveal>
          <div className="flex flex-wrap gap-3">
            {s.industries.map((ind, i) => <ScrollReveal key={ind} delay={i * 50}><span className="tag-badge">{ind}</span></ScrollReveal>)}
          </div>
        </div>
      </section>

      <section className="section-pad bg-eco-deepest">
        <div className="section-inner">
          <ScrollReveal>
            <div className="flex items-center gap-3 mb-8"><HelpCircle size={24} className="text-eco-lime" /><div><p className="eyebrow">Common Questions</p><h2 className="section-title">Frequently Asked Questions</h2></div></div>
          </ScrollReveal>
          <div className="max-w-3xl">
            {s.faqs.map((faq, i) => (
              <ScrollReveal key={i} delay={i * 60}>
                <div className="accordion-item">
                  <button className="accordion-trigger" onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}>
                    <span>{faq.q}</span>
                    <ChevronDown size={16} className={`text-eco-lime transition-transform flex-shrink-0 ml-4 ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  <div className={`accordion-content ${openFaq === i ? 'open' : ''}`}>
                    <p className="text-eco-muted text-sm leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad text-center" style={{ background: 'linear-gradient(135deg, #0d2818 0%, #1a4a32 100%)' }}>
        <div className="max-w-2xl mx-auto px-5">
          <ScrollReveal>
            <p className="eyebrow justify-center">Ready to Start?</p>
            <h2 className="section-title mb-4">Request a Quote for {s.title}</h2>
            <p className="section-desc mx-auto mb-8">Contact us for a free, no-obligation quote. We respond within 2 business hours.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <button onClick={() => setQuoteOpen(true)} className="btn-primary">Get a Free Quote <ArrowRight size={14} /></button>
              <a href="tel:+27715178696" className="btn-secondary"><Phone size={14} />Call Now</a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <QuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} preselectedService={s.title} />
    </>
  );
}
