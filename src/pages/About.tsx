import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Target, Eye, Shield, Leaf, Users, Zap } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import QuoteModal from '../components/QuoteModal';

const values = [
  { icon: <Shield size={24} className="text-eco-lime" />, title: 'Compliance First', desc: 'Every service is underpinned by strict regulatory compliance with South African environmental and business law.' },
  { icon: <Leaf size={24} className="text-eco-lime" />, title: 'Environmental Responsibility', desc: 'We genuinely care about the environment — not just ticking boxes. Our operations protect South Africa\'s ecosystems.' },
  { icon: <Users size={24} className="text-eco-lime" />, title: 'Professional Excellence', desc: 'Trained, certified teams delivering services to the highest professional standards, every time.' },
  { icon: <Zap size={24} className="text-eco-lime" />, title: 'Reliability', desc: 'In industrial operations, downtime is costly. We show up, deliver, and don\'t let our clients down.' },
];

export default function About() {
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <>
      <section className="page-hero">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute right-[5%] top-1/2 -translate-y-1/2 opacity-[0.07] hidden xl:block pointer-events-none">
          <img src="/mascot.png" alt="" aria="true" className="w-auto h-auto" />
        </div>
        <div className="max-w-6xl mx-auto px-5 md:px-10 relative z-10">
          <p className="eyebrow">About EcoAxis</p>
          <h1 className="font-display text-[clamp(3rem,6vw,5.5rem)] font-black text-white uppercase leading-none tracking-tight mb-4">
            Built for Industry.<br /><span className="text-eco-lime">Committed to Compliance.</span>
          </h1>
          <p className="text-eco-mist text-lg font-light leading-relaxed max-w-2xl">
            EcoAxis Compliance Group (Pty) Ltd is a South African industrial and environmental services company — delivering reliable, sustainable and compliant solutions to sectors that cannot afford downtime or non-compliance.
          </p>
          <div className="flex gap-3 mt-8">
            <button onClick={() => setQuoteOpen(true)} className="btn-primary">Get a Quote <ArrowRight size={14} /></button>
            <Link to="/services" className="btn-secondary">Our Services</Link>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="section-pad bg-eco-deepest">
        <div className="section-inner">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <p className="eyebrow">Who We Are</p>
              <h2 className="section-title mb-5">Your Industrial & Environmental Partner</h2>
              <p className="text-eco-mist text-base leading-relaxed mb-4">
                Headquartered in Makushu, Limpopo — EcoAxis Compliance Group specialises in four core service lines: diesel and fuel supply, industrial lubricants, waste management, and used oil collection and disposal.
              </p>
              <p className="text-eco-muted text-sm leading-relaxed mb-6">
                We serve mining companies, construction firms, transport and logistics operations, manufacturing plants, industrial facilities, government departments, and municipalities. Our clients trust us to deliver professional, reliable services while meeting every environmental and regulatory obligation.
              </p>
              <div className="flex flex-col gap-2.5">
                {['Fully registered with CIPC, SARS, CSD and COIDA', 'B-BBEE compliant — government tender-ready', 'Nationally operating from Johannesburg base', 'Professional, trained field service teams', 'Complete compliance documentation provided'].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-eco-mist"><CheckCircle size={14} className="text-eco-lime flex-shrink-0" />{item}</div>
                ))}
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="relative">
                <img src="/industrial-lubricants.png" alt="Industrial operations" className="rounded-lg w-full h-80 object-cover" />
                <div className="absolute inset-0 rounded-lg bg-gradient-to-t from-eco-deepest/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-eco-forest/90 border border-eco-lime/20 rounded-lg p-4 backdrop-blur-sm flex items-center gap-3">
                    <img src="/1482.png" alt="EcoAxis" className="h-10 w-auto" />
                    <div>
                      <div className="text-white font-bold text-sm">Solutions Today,</div>
                      <div className="text-eco-lime text-xs font-semibold">Sustainability Tomorrow.</div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-pad bg-eco-forest">
        <div className="section-inner">
          <ScrollReveal><div className="text-center mb-12"><p className="eyebrow justify-center">Direction & Purpose</p><h2 className="section-title">Vision, Mission & Values</h2></div></ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <ScrollReveal direction="left">
              <div className="card-dark">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-eco-lime/10 border border-eco-lime/30 flex items-center justify-center"><Eye size={20} className="text-eco-lime" /></div>
                  <h3 className="font-display text-xl font-bold text-eco-lime uppercase tracking-wide">Our Vision</h3>
                </div>
                <p className="text-eco-mist text-sm leading-relaxed">To become a leading provider of integrated environmental and industrial support services in Africa through innovation, reliability, and sustainability.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="card-dark">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-eco-lime/10 border border-eco-lime/30 flex items-center justify-center"><Target size={20} className="text-eco-lime" /></div>
                  <h3 className="font-display text-xl font-bold text-eco-lime uppercase tracking-wide">Our Mission</h3>
                </div>
                <p className="text-eco-mist text-sm leading-relaxed">To provide professional, efficient, and environmentally responsible services that support industrial growth while protecting the environment and ensuring regulatory compliance.</p>
              </div>
            </ScrollReveal>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 70}>
                <div className="bg-eco-dark border border-eco-lime/10 rounded-lg p-5 hover:border-eco-lime/30 transition-all duration-300 text-center">
                  <div className="w-12 h-12 rounded-full bg-eco-lime/10 flex items-center justify-center mx-auto mb-4">{v.icon}</div>
                  <h4 className="font-display text-lg font-bold text-white uppercase tracking-wide mb-2">{v.title}</h4>
                  <p className="text-eco-muted text-sm leading-relaxed">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage & Contact */}
      <section className="section-pad bg-eco-deepest">
        <div className="section-inner">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <ScrollReveal direction="left">
              <p className="eyebrow">Where We Operate</p>
              <h2 className="section-title mb-5">National Service Coverage</h2>
              <p className="text-eco-mist text-sm leading-relaxed mb-6">Operating across South Africa's major industrial and economic provinces, with mobile delivery teams capable of reaching remote mining, construction and industrial sites.</p>
              <div className="grid grid-cols-2 gap-2">
                {['Limpopo', 'Gauteng', 'Mpumalanga', 'North West', 'KwaZulu-Natal', 'Western Cape','Eastern Cape', 'Free State', 'Northern Cape'].map((p) => (
                  <div key={p} className="flex items-center gap-2 bg-eco-forest border border-eco-lime/10 rounded px-3 py-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-eco-lime flex-shrink-0" />
                    <span className="text-eco-mist text-sm font-medium">{p}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="card-dark p-8">
                <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide mb-6">Contact Information</h3>
                <div className="flex flex-col gap-4">
                  {[{ label: 'Primary Contact', value: '+27 71 517 8696' }, { label: 'Secondary Contact', value: '+27 69 708 1778' }, { label: 'Alternative', value: '+27 78 713 8860' }, { label: 'Email', value: 'info@ecoaxisgroup.co.za' }, { label: 'Location', value: 'Makushu, Limpopo, South Africa' }, { label: 'CIPC Reg No.', value: '2026/441406/07' }, { label: 'COIDA CF Reg', value: 'Compliant' }].map((item) => (
                    <div key={item.label} className="flex flex-col border-b border-eco-lime/10 pb-3">
                      <span className="text-[10px] font-bold tracking-widest text-eco-lime uppercase">{item.label}</span>
                      <span className="text-eco-mist text-sm mt-0.5">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-eco-forest text-center">
        <div className="max-w-2xl mx-auto px-5">
          <ScrollReveal>
            <p className="eyebrow justify-center">Ready to Partner?</p>
            <h2 className="section-title mb-4">Start Working with EcoAxis</h2>
            <p className="section-desc mx-auto mb-8">Contact us today for a free, no-obligation consultation and quote.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <button onClick={() => setQuoteOpen(true)} className="btn-primary">Request a Quote <ArrowRight size={14} /></button>
              <Link to="/contact" className="btn-secondary">Contact Us</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <QuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
