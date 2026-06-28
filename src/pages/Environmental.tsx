import { useState } from 'react';
import { ArrowRight, Phone, Leaf, Recycle, Droplets, Shield, AlertTriangle, CheckCircle } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import QuoteModal from '../components/QuoteModal';

const ecoCommitments = [
  { icon: <Leaf size={24} className="text-eco-lime" />, title: 'Zero Illegal Dumping', desc: 'Absolute zero tolerance for illegal dumping. All waste and used oil is transported to certified facilities for compliant processing.' },
  { icon: <Recycle size={24} className="text-eco-lime" />, title: 'Re-Refining Priority', desc: 'Used oil collected by EcoAxis is directed to approved re-refining facilities wherever possible, supporting South Africa\'s circular economy.' },
  { icon: <Droplets size={24} className="text-eco-lime" />, title: 'Water Protection', desc: 'Every collection and transport process includes spill prevention measures to protect South Africa\'s water resources from contamination.' },
  { icon: <Shield size={24} className="text-eco-lime" />, title: 'Full Documentation', desc: 'Complete waste manifests, transport permits and disposal certificates create a traceable chain of custody for all materials.' },
];

const oilFacts = [
  { stat: '1 litre', label: 'of used oil can contaminate up to 1 million litres of water' },
  { stat: '500M+ litres', label: 'of used oil generated annually in South Africa' },
  { stat: '90%+', label: 'of used oil in SA is improperly disposed of' },
  { stat: 'R10M', label: 'maximum fine for illegal hazardous waste dumping' },
];

const regulations = [
  'National Environmental Management: Waste Act (Act 59 of 2008)',
  'National Water Act (Act 36 of 1998) — water resource protection',
  'Hazardous Substances Act (Act 15 of 1973)',
  'Environment Conservation Act (Act 73 of 1989)',
  'National Environmental Management Act (Act 107 of 1998)',
  'Waste Classification and Management Regulations',
  'SANS 10234 — South African National Standard for hazardous waste classification',
  'Norms and Standards for Assessment of Waste for Landfill Disposal',
];

const services = [
  {
    icon: <Recycle size={28} className="text-eco-lime" />,
    title: 'Used Oil Collection & Disposal',
    desc: 'Complete used oil management — from on-site collection containers and scheduled collection to certified transport and compliant disposal at approved facilities.',
    features: ['On-site collection container supply', 'Scheduled collection programmes', 'Certified hazardous waste transport', 'Approved disposal facility routing', 'Full waste manifest documentation', 'Disposal certificates for your records'],
  },
  {
    icon: <Leaf size={28} className="text-eco-lime" />,
    title: 'Waste Management',
    desc: 'Industrial waste collection, segregation and compliant disposal covering general waste, industrial waste streams and hazardous materials.',
    features: ['Industrial waste stream assessment', 'Proper waste segregation and sorting', 'Hazardous waste handling and transport', 'General waste collection and removal', 'Site cleaning and clear-up services', 'Compliance certificates and documentation'],
  },
  {
    icon: <AlertTriangle size={28} className="text-eco-lime" />,
    title: 'Environmental Compliance',
    desc: 'We help your operations meet every environmental regulatory requirement with proper documentation, compliant processes and audit-ready records.',
    features: ['Environmental compliance assessment', 'Waste management plan development', 'Regulatory documentation preparation', 'Audit-ready compliance records', 'Environmental incident response', 'Ongoing compliance support'],
  },
];

export default function Environmental() {
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <>
      <section className="page-hero">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute right-[5%] top-1/2 -translate-y-1/2 opacity-[0.07] hidden xl:block pointer-events-none">
          <img src="/mascot.png" alt="" aria="true" className="w-auto h-auto" />
        </div>
        <div className="max-w-6xl mx-auto px-5 md:px-10 relative z-10">
          <p className="eyebrow">Our Green Commitment</p>
          <h1 className="font-display text-[clamp(3rem,6vw,5.5rem)] font-black text-white uppercase leading-none tracking-tight mb-4">
            Environmental<br /><span className="text-eco-lime">Solutions</span>
          </h1>
          <p className="text-eco-mist text-lg font-light leading-relaxed max-w-2xl">
            Environmental responsibility is not a side benefit of our services — it is the core of everything we do. EcoAxis delivers compliant, sustainable solutions that protect South Africa's environment.
          </p>
        </div>
      </section>

      <section className="section-pad bg-eco-deepest">
        <div className="section-inner">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="eyebrow justify-center">The Reality</p>
              <h2 className="section-title">Used Oil: South Africa's Hidden Crisis</h2>
              <p className="section-desc mx-auto">Used engine oil and industrial lubricants are classified as hazardous waste under South African law. Improper disposal has devastating environmental consequences.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {oilFacts.map((fact, i) => (
              <ScrollReveal key={fact.label} delay={i * 70}>
                <div className="bg-eco-forest border border-eco-lime/10 rounded-lg p-6 text-center hover:border-eco-lime/30 transition-all duration-300">
                  <div className="font-display text-4xl font-black text-eco-lime leading-none mb-2">{fact.stat}</div>
                  <p className="text-eco-muted text-sm leading-relaxed">{fact.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal>
            <div className="bg-eco-forest border border-red-500/30 rounded-lg p-6">
              <div className="flex items-start gap-3">
                <AlertTriangle size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display text-sm font-bold tracking-widest text-red-400 uppercase mb-2">Legal Warning</h4>
                  <p className="text-eco-mist text-sm leading-relaxed">
                    Under the National Environmental Management: Waste Act (Act 59 of 2008), dumping used oil is a criminal offence. Companies and individuals responsible for illegal dumping face fines of up to R10 million and/or imprisonment. Using a non-compliant disposal service does not absolve you of liability — the generator of hazardous waste retains responsibility from cradle to grave.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-pad bg-eco-forest">
        <div className="section-inner">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="eyebrow justify-center">What We Deliver</p>
              <h2 className="section-title">Environmental Services</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <ScrollReveal key={svc.title} delay={i * 80}>
                <div className="card-dark h-full flex flex-col">
                  <div className="w-12 h-12 rounded-full bg-eco-lime/10 border border-eco-lime/30 flex items-center justify-center mb-4">{svc.icon}</div>
                  <h3 className="font-display text-lg font-bold text-eco-lime uppercase tracking-wide mb-3">{svc.title}</h3>
                  <p className="text-eco-mist text-sm leading-relaxed mb-4 flex-grow">{svc.desc}</p>
                  <div className="flex flex-col gap-2">
                    {svc.features.map((f) => (
                      <div key={f} className="flex items-center gap-2 text-sm text-eco-muted">
                        <CheckCircle size={12} className="text-eco-lime flex-shrink-0" />{f}
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-eco-deepest">
        <div className="section-inner">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <p className="eyebrow">Our Standard</p>
              <h2 className="section-title mb-5">Environmental Commitment</h2>
              <p className="text-eco-mist text-sm leading-relaxed mb-6">
                Environmental protection is embedded in every service EcoAxis delivers. We don't treat compliance as a checkbox — we treat it as a fundamental obligation to South Africa's future.
              </p>
              <div className="flex flex-col gap-4">
                {ecoCommitments.map((c) => (
                  <div key={c.title} className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-eco-lime/10 border border-eco-lime/30 flex items-center justify-center flex-shrink-0">{c.icon}</div>
                    <div>
                      <h4 className="font-display text-sm font-bold text-white uppercase tracking-wide mb-1">{c.title}</h4>
                      <p className="text-eco-muted text-sm leading-relaxed">{c.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="relative rounded-lg overflow-hidden">
                <img src="/recycle - file.jpg" alt="Environmental operations" className="w-full h-80 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-eco-deepest/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-eco-forest/90 border border-eco-lime/20 rounded-lg p-4 backdrop-blur-sm flex items-center gap-3">
                    <Leaf size={24} className="text-eco-lime" />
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

      <section className="section-pad bg-eco-forest">
        <div className="section-inner">
          <ScrollReveal>
            <div className="text-center mb-10">
              <p className="eyebrow justify-center">Regulatory Framework</p>
              <h2 className="section-title">Key Environmental Legislation</h2>
              <p className="section-desc mx-auto">EcoAxis operates in full compliance with all relevant South African environmental and waste management legislation.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {regulations.map((reg, i) => (
              <ScrollReveal key={reg} delay={i * 50}>
                <div className="flex items-start gap-3 bg-eco-dark border border-eco-lime/10 rounded-lg px-4 py-3 hover:border-eco-lime/30 transition-all duration-300">
                  <CheckCircle size={16} className="text-eco-lime flex-shrink-0 mt-0.5" />
                  <span className="text-eco-mist text-sm leading-relaxed">{reg}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad text-center" style={{ background: 'linear-gradient(135deg, #0d2818 0%, #1a4a32 100%)' }}>
        <div className="max-w-2xl mx-auto px-5">
          <ScrollReveal>
            <p className="eyebrow justify-center">Protect Your Business</p>
            <h2 className="section-title mb-4">Get Compliant Environmental Services</h2>
            <p className="section-desc mx-auto mb-8">Don't risk non-compliance. Contact EcoAxis for compliant, documented environmental services that protect your operations and South Africa's environment.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <button onClick={() => setQuoteOpen(true)} className="btn-primary">Get a Free Quote <ArrowRight size={14} /></button>
              <a href="tel:+27715178696" className="btn-secondary"><Phone size={14} />Call +27 71 517 8696</a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <QuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
