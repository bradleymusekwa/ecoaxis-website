import { useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import QuoteModal from '../components/QuoteModal';

const industries = [
  { icon: '⛏', title: 'Mining', desc: "South Africa's mining sector demands uninterrupted fuel supply, reliable lubricants for heavy equipment, and compliant waste management. EcoAxis provides all three — with 24/7 emergency fuel capability for remote operations.", services: ['Bulk Diesel Delivery', 'Heavy Equipment Lubricants', 'Used Oil Collection', 'Waste Management'], needs: ['24/7 fuel availability for continuous operations', 'Heavy-duty lubricants for mining machinery', 'Compliant hazardous waste disposal', 'Remote site delivery capability'], image: '/Mining - file.jpg' },
  { icon: '🏗', title: 'Construction', desc: 'Construction projects need reliable fuel for plant and equipment, site waste management, and compliant used oil disposal. We serve construction companies of all sizes.', services: ['Site Fuel Delivery', 'Construction Waste Management', 'Plant Lubricants', 'Oil Disposal'], needs: ['Reliable fuel for plant and machinery', 'Construction site waste removal', 'Lubricants for heavy plant', 'Compliance documentation for site managers'], image: '/Construction - file.jpg' },
  { icon: '🚛', title: 'Transport & Logistics', desc: 'Fleets need reliable fuel supply, correct engine oils, and compliant disposal of used engine oil. EcoAxis serves transport companies with bulk diesel, fleet lubricants and used oil collection programmes.', services: ['Bulk Diesel Supply', 'Fleet Engine Oils', 'Used Oil Collection', 'Waste Management'], needs: ['Competitive bulk diesel pricing', 'Correct engine oils for mixed fleets', 'Regular used oil collection', 'Compliance certificates for audit'], image: '/Transport & Logistics - file.jpg' },
  { icon: '🏭', title: 'Manufacturing', desc: 'Manufacturing plants require consistent lubricant supply for machinery, waste stream management and compliant disposal of industrial oils. We provide integrated service programmes.', services: ['Industrial Lubricants', 'Waste Management', 'Used Oil Disposal', 'Fuel Supply'], needs: ['Continuous lubricant supply to maintain production', 'Industrial waste stream management', 'Compliant used oil and lubricant disposal', 'Full compliance documentation'], image: '/Manufacturing - file.jpg' },
  { icon: '🏛', title: 'Government & Municipalities', desc: 'Government departments and municipalities require B-BBEE compliant, CSD-registered service providers. EcoAxis meets all procurement requirements for public sector contracts.', services: ['Fuel Supply', 'Waste Management', 'Used Oil Disposal', 'Lubricants'], needs: ['B-BBEE compliant service provider', 'CSD-registered supplier', 'Full tax and CIPC compliance', 'Proper invoicing and documentation'], image: '/Union Buildings - file.jpg' },
  { icon: '⚙️', title: 'Industrial Facilities', desc: 'Power plants, refineries, processing facilities and other industrial operations need integrated fuel, lubrication and waste management solutions.', services: ['Industrial Fuel Supply', 'Specialty Lubricants', 'Hazardous Waste', 'Used Oil Disposal'], needs: ['Reliable industrial fuel supply', 'Specialty lubricants for process equipment', 'Hazardous waste compliance', 'Integrated service programmes'], image: 'Industrial Facilities - file.jpg' },
];

const hse = ['Health and safety compliance on every site visit', 'Trained staff with appropriate PPE at all times', 'Environmental protection embedded in all service delivery', 'Full regulatory compliance with SA environmental law', 'Hazardous material handling by certified personnel', 'Zero tolerance for illegal dumping or non-compliant disposal'];

export default function Industries() {
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <>
      <section className="page-hero">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute right-[5%] top-1/2 -translate-y-1/2 opacity-[0.07] hidden xl:block pointer-events-none">
          <img src="/mascot.png" alt="" aria="true" className="w-auto h-auto" />
        </div>
        <div className="max-w-6xl mx-auto px-5 md:px-10 relative z-10">
          <p className="eyebrow">Who We Serve</p>
          <h1 className="font-display text-[clamp(3rem,6vw,5.5rem)] font-black text-white uppercase leading-none tracking-tight mb-4">Industries We Serve</h1>
          <p className="text-eco-mist text-lg font-light leading-relaxed max-w-2xl">EcoAxis serves South Africa's most demanding industrial sectors — delivering compliant, professional fuel, lubricant and waste management services wherever they're needed.</p>
        </div>
      </section>

      {industries.map((ind, idx) => (
        <section key={ind.title} className={`section-pad ${idx % 2 === 0 ? 'bg-eco-deepest' : 'bg-eco-forest'}`}>
          <div className="section-inner">
            <div className={`grid lg:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
              <ScrollReveal direction={idx % 2 === 0 ? 'left' : 'right'}>
                <div className="flex items-center gap-4 mb-4"><span className="text-4xl">{ind.icon}</span><span className="text-xs font-bold tracking-widest text-eco-lime uppercase border border-eco-lime/30 px-3 py-1 rounded-sm">Industry</span></div>
                <h2 className="section-title mb-4">{ind.title}</h2>
                <p className="text-eco-mist text-sm leading-relaxed mb-6">{ind.desc}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div>
                    <h4 className="font-display text-sm font-bold tracking-widest text-white uppercase mb-3">Services Used</h4>
                    <div className="flex flex-col gap-2">{ind.services.map((sv) => <div key={sv} className="flex items-center gap-2 text-sm text-eco-mist"><div className="w-1.5 h-1.5 rounded-full bg-eco-lime flex-shrink-0" />{sv}</div>)}</div>
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold tracking-widest text-white uppercase mb-3">Key Needs</h4>
                    <div className="flex flex-col gap-2">{ind.needs.map((n) => <div key={n} className="flex items-center gap-2 text-sm text-eco-muted"><div className="w-1.5 h-1.5 rounded-full bg-eco-lime/40 flex-shrink-0" />{n}</div>)}</div>
                  </div>
                </div>
                <button onClick={() => setQuoteOpen(true)} className="btn-primary">Get a {ind.title} Quote <ArrowRight size={14} /></button>
              </ScrollReveal>
              <ScrollReveal direction={idx % 2 === 0 ? 'right' : 'left'} className={idx % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                <div className="relative rounded-lg overflow-hidden">
                  <img src={ind.image} alt={`${ind.title} industry`} className="w-full h-64 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-eco-deepest/60 to-transparent" />
                  <div className="absolute bottom-4 left-4"><span className="inline-flex items-center gap-2 bg-eco-lime text-eco-deepest text-xs font-black tracking-widest px-3 py-1.5 rounded-sm uppercase"><span>{ind.icon}</span>{ind.title}</span></div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      ))}

      <section className="section-pad" style={{ background: 'linear-gradient(135deg, #0d2818 0%, #1a4a32 100%)' }}>
        <div className="section-inner">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <ScrollReveal direction="left">
              <p className="eyebrow">Our Commitment</p>
              <h2 className="section-title mb-5">Health, Safety & Environment</h2>
              <p className="text-eco-mist text-sm leading-relaxed mb-6">Across all industries we serve, EcoAxis maintains the highest standards of health, safety and environmental protection.</p>
              <div className="flex flex-col gap-3">
                {hse.map((h) => <div key={h} className="flex items-start gap-2.5 text-sm text-eco-mist"><div className="w-1.5 h-1.5 rounded-full bg-eco-lime flex-shrink-0 mt-2" />{h}</div>)}
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="card-dark">
                <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide mb-4">Not Sure If We Serve Your Industry?</h3>
                <p className="text-eco-mist text-sm leading-relaxed mb-6">Contact us — we'll tell you straight away whether we can help.</p>
                <div className="flex flex-col gap-3">
                  <a href="tel:+27715178696" className="btn-primary justify-center"><Phone size={14} />Call +27 71 517 8696</a>
                  <button onClick={() => setQuoteOpen(true)} className="btn-secondary justify-center">Request a Quote</button>
                  <a href="mailto:info@ecoaxisgroup.co.za" className="text-eco-lime text-sm font-medium text-center hover:underline">info@ecoaxisgroup.co.za</a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <QuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
