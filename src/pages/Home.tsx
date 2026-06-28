import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Shield, Leaf, Wrench, Recycle, Droplets, CheckCircle, Star, Clock, Award, Users, Globe2, ChevronDown } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import QuoteModal from '../components/QuoteModal';

const services = [
  { icon: <Droplets size={26} className="text-eco-lime" />, title: 'Diesel & Fuel Supply', desc: 'Bulk diesel and fuel delivery for mining, construction and industrial operations. Emergency 24/7 supply available.', path: '/services/diesel-fuel', tags: ['Bulk Delivery', 'Emergency Supply', 'Site Delivery'] },
  { icon: <Wrench size={26} className="text-eco-lime" />, title: 'Industrial Lubricants', desc: 'Full range of hydraulic oils, engine oils, gear oils and greases for heavy-duty industrial machinery.', path: '/services/lubricants', tags: ['Hydraulic Oils', 'Engine Oils', 'Greases'] },
  { icon: <Recycle size={26} className="text-eco-lime" />, title: 'Waste Management', desc: 'Industrial and general waste collection, segregation, and environmentally compliant removal services.', path: '/services/waste-management', tags: ['Industrial Waste', 'Site Cleaning', 'Compliance Docs'] },
  { icon: <Leaf size={26} className="text-eco-lime" />, title: 'Used Oil Disposal', desc: 'Safe and compliant used oil collection, storage, transportation and disposal — preventing environmental damage.', path: '/services/used-oil-disposal', tags: ['Oil Collection', 'Safe Transport', 'Environmental Docs'] },
];

const stats = [
  { value: '4', label: 'Core Service Lines', suffix: '' },
  { value: '9', label: 'Provinces Covered', suffix: '' },
  { value: '5', label: 'Compliance Certs', suffix: '' },
  { value: '24', label: 'Emergency Response', suffix: '/7' },
];

const why = [
  { icon: <Shield size={22} className="text-eco-lime" />, title: 'Fully Compliant', desc: 'CIPC, SARS, B-BBEE, CSD and COIDA registered. Government tender-ready and audit-proof.' },
  { icon: <Clock size={22} className="text-eco-lime" />, title: '24/7 Availability', desc: 'Emergency fuel supply around the clock. We keep your operations running when it matters most.' },
  { icon: <Leaf size={22} className="text-eco-lime" />, title: 'Environmentally Responsible', desc: 'Zero tolerance for illegal dumping. All services meet South African environmental regulations.' },
  { icon: <Award size={22} className="text-eco-lime" />, title: 'Professional Service', desc: 'Trained field teams delivering reliable, high-quality services every time, on time.' },
  { icon: <Globe2 size={22} className="text-eco-lime" />, title: 'National Coverage', desc: 'Operating across all major industrial provinces from our Johannesburg headquarters.' },
  { icon: <Users size={22} className="text-eco-lime" />, title: 'Industry Expertise', desc: 'Specialists in mining, construction, transport, manufacturing and government sectors.' },
];

const industries = [
  { icon: '⛏', label: 'Mining' }, { icon: '🏗', label: 'Construction' }, { icon: '🚛', label: 'Transport' }, { icon: '🏭', label: 'Manufacturing' },
  { icon: '⚙️', label: 'Industrial' }, { icon: '🏛', label: 'Government' }, { icon: '🏙', label: 'Municipalities' }, { icon: '🔩', label: 'Engineering' },
];

export default function Home() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => { const t = setTimeout(() => setHeroLoaded(true), 100); return () => clearTimeout(t); }, []);

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #061410 0%, #0d2818 40%, #1a4a32 100%)' }}>
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle, #22c55e 0%, transparent 70%)', transform: 'translate(30%, -20%)' }} />
        <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-10 py-24 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <div className={`flex-1 transition-all duration-1000 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <p className="eyebrow">South Africa's Industrial & Environmental Partner</p>
              <h1 className="font-display text-[clamp(3rem,7vw,6rem)] font-black text-white uppercase leading-[0.92] tracking-tight">
                Solutions Today,
                <span className="block text-eco-lime" style={{ textShadow: '0 0 40px rgba(34,197,94,0.5)' }}>Sustainability<br />Tomorrow.</span>
              </h1>
              <p className="text-eco-mist text-base md:text-lg font-light leading-relaxed mt-5 max-w-[520px]">
                Diesel supply, industrial lubricants, waste management and compliant used oil disposal — serving mining, construction and industry across South Africa.
              </p>
              <div className="flex flex-wrap gap-2 mt-6">
                {['CIPC Registered', 'SARS Compliant', 'B-BBEE Compliant', 'CSD Registered', 'COIDA Registered'].map((b) => (
                  <span key={b} className="text-[11px] font-bold tracking-wider text-eco-mist/80 border border-eco-lime/25 bg-eco-lime/5 px-3 py-1.5 rounded-sm uppercase">{b}</span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mt-8">
                <button onClick={() => setQuoteOpen(true)} className="btn-primary text-base px-8 py-4">Get a Free Quote<ArrowRight size={16} /></button>
                <button onClick={() => document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' })} className="btn-secondary text-base px-8 py-4">Explore Services<ChevronDown size={16} /></button>
                <a href="tel:+27715178696" className="flex items-center gap-2 text-eco-mist hover:text-eco-lime transition-colors text-sm font-medium"><Phone size={15} />+27 71 517 8696</a>
              </div>
            </div>
            <div className={`flex-shrink-0 transition-all duration-1000 delay-200 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <img
                src="/ChatGPT_Image_Jun_13,_2026,_12_15_39_PM copy.png"
                alt="EcoAxis Mascot"
                className="w-[280px] sm:w-[340px] lg:w-[420px] h-auto animate-float drop-shadow-[0_0_40px_rgba(34,197,94,0.25)]"
              />
            </div>
          </div>
        </div>
        <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-1000 delay-500 ${heroLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <span className="text-[10px] font-bold tracking-[0.2em] text-eco-muted uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-eco-lime to-transparent animate-scroll-hint" />
        </div>
      </section>

      {/* STATS */}
      <div className="bg-eco-mid border-y border-eco-lime/15">
        <div className="max-w-6xl mx-auto px-5 md:px-10 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-eco-lime/15">
            {stats.map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 80} className="py-4 text-center px-4">
                <div className="stat-number">{s.value}<span className="text-2xl">{s.suffix}</span></div>
                <div className="text-eco-muted text-xs font-semibold tracking-wider uppercase mt-1">{s.label}</div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* SERVICES */}
      <section id="services-section" className="section-pad bg-eco-deepest">
        <div className="section-inner">
          <ScrollReveal>
            <div className="section-header mb-12">
              <p className="eyebrow">What We Do</p>
              <h2 className="section-title">Core Services</h2>
              <p className="section-desc">Four specialised service lines covering every aspect of your fuel, lubrication, and environmental compliance needs.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 80}>
                <div className="card-dark flex flex-col h-full">
                  <div className="service-icon mb-5">{s.icon}</div>
                  <h3 className="font-display text-xl font-bold text-white uppercase tracking-wide mb-3">{s.title}</h3>
                  <p className="text-eco-muted text-sm leading-relaxed flex-1 mb-4">{s.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {s.tags.map((t) => <span key={t} className="text-[10px] font-semibold tracking-wider text-eco-muted border border-eco-lime/15 px-2 py-1 rounded-sm">{t}</span>)}
                  </div>
                  <Link to={s.path} className="flex items-center gap-1.5 text-eco-lime text-sm font-semibold hover:gap-3 transition-all mt-auto">Learn More <ArrowRight size={14} /></Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal className="text-center mt-10">
            <Link to="/services" className="btn-outline-green">View All Services<ArrowRight size={14} /></Link>
          </ScrollReveal>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-pad bg-eco-forest">
        <div className="section-inner">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <p className="eyebrow">Why Choose EcoAxis</p>
              <h2 className="section-title mb-4">The Trusted Industrial Partner</h2>
              <p className="section-desc mb-6">We combine deep industry expertise with full regulatory compliance, professional delivery teams and genuine environmental commitment.</p>
              <div className="flex flex-col gap-2 mb-8">
                {['Fully compliant across 5 regulatory bodies', 'Government & corporate tender-ready', 'National coverage from Johannesburg base', '24/7 emergency fuel response'].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-eco-mist"><CheckCircle size={14} className="text-eco-lime flex-shrink-0" />{item}</div>
                ))}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setQuoteOpen(true)} className="btn-primary">Request a Quote</button>
                <Link to="/about" className="btn-secondary">About Us</Link>
              </div>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {why.map((w, i) => (
                <ScrollReveal key={w.title} delay={i * 60} direction="right">
                  <div className="bg-eco-dark border border-eco-lime/10 rounded-lg p-5 hover:border-eco-lime/30 transition-all duration-300">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-eco-lime/10 flex items-center justify-center flex-shrink-0">{w.icon}</div>
                      <h4 className="font-display text-base font-bold text-white uppercase tracking-wide">{w.title}</h4>
                    </div>
                    <p className="text-eco-muted text-sm leading-relaxed">{w.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="section-pad bg-eco-deepest">
        <div className="section-inner">
          <ScrollReveal><div className="text-center mb-10"><p className="eyebrow mx-auto justify-center">Who We Serve</p><h2 className="section-title">Industries We Power</h2></div></ScrollReveal>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mb-10">
            {industries.map((ind, i) => (
              <ScrollReveal key={ind.label} delay={i * 40}>
                <div className="bg-eco-forest border border-eco-lime/10 rounded-lg p-4 text-center hover:border-eco-lime/30 hover:bg-eco-mid transition-all duration-200 cursor-default">
                  <div className="text-2xl mb-2">{ind.icon}</div>
                  <div className="text-eco-mist text-xs font-semibold tracking-wide">{ind.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal className="text-center"><Link to="/industries" className="btn-outline-green">View All Industries<ArrowRight size={14} /></Link></ScrollReveal>
        </div>
      </section>

      {/* COMPLIANCE BAND */}
      <section className="py-16 px-5 md:px-10" style={{ background: 'linear-gradient(135deg, #0d2818 0%, #1a4a32 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <ScrollReveal><div className="text-center mb-10"><p className="eyebrow mx-auto justify-center">Credentials</p><h2 className="section-title">Compliance & Registrations</h2></div></ScrollReveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[{ code: 'CIPC', name: 'Company Registration', reg: '2026/441406/07' }, { code: 'SARS', name: 'Tax Compliance', reg: 'Clearance Available' }, { code: 'B-BBEE', name: 'Empowerment', reg: 'Certificate Available' }, { code: 'CSD', name: 'Supplier Database', reg: 'Govt Tender Ready' }, { code: 'COIDA', name: 'Occupational Safety', reg: 'Compliant' }].map((c, i) => (
              <ScrollReveal key={c.code} delay={i * 60}>
                <div className="bg-eco-deepest/60 border border-eco-lime/15 rounded-lg p-5 text-center hover:border-eco-lime/40 transition-all duration-300">
                  <div className="font-display text-3xl font-black text-eco-lime text-glow-green mb-2">{c.code}</div>
                  <div className="text-white text-xs font-bold tracking-wide mb-1">{c.name}</div>
                  <div className="text-eco-muted text-[10px]">{c.reg}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal className="text-center mt-8"><Link to="/compliance" className="btn-outline-green">View Full Compliance Details<ArrowRight size={14} /></Link></ScrollReveal>
        </div>
      </section>

      {/* EMERGENCY BAND */}
      <section className="relative pt-12 pb-10 px-5 md:px-10 overflow-hidden" style={{ background: '#0d2818' }}>
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="max-w-6xl mx-auto relative z-10">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row items-center gap-8 justify-between">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-full bg-eco-lime/20 border-2 border-eco-lime flex items-center justify-center flex-shrink-0 animate-pulse-glow">
                  <Phone size={24} className="text-eco-lime" />
                </div>
                <div>
                  <div className="font-display text-2xl font-black text-white uppercase tracking-wide">24/7 Emergency Fuel Supply</div>
                  <p className="text-eco-muted text-sm mt-1">Operational emergencies don't keep office hours. Neither do we.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <a href="tel:+27715178696" className="btn-primary whitespace-nowrap"><Phone size={15} />Call Now</a>
                <a href={`https://wa.me/27715178696?text=${encodeURIComponent('URGENT: I need emergency fuel supply.')}`} target="_blank" rel="noopener noreferrer" className="btn-secondary whitespace-nowrap">WhatsApp</a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="pt-6 pb-20 px-5 md:px-10 lg:px-16 bg-eco-forest">
        <div className="section-inner text-center">
          <ScrollReveal>
            <img src="/1482.png" alt="EcoAxis" className="h-40 w-auto mx-auto mb-6 opacity-80" />
            <p className="eyebrow justify-center">Ready to Start?</p>
            <h2 className="section-title mb-4">Partner with EcoAxis Today</h2>
            <p className="section-desc mx-auto text-center mb-8">Get a free, no-obligation quote for your industrial fuel, lubricants or waste management needs.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <button onClick={() => setQuoteOpen(true)} className="btn-primary text-base px-8 py-4">Get a Free Quote<ArrowRight size={16} /></button>
              <a href="tel:+27715178696" className="btn-secondary text-base px-8 py-4"><Phone size={16} />Call +27 71 517 8696</a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <QuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
