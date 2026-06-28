import { useState } from 'react';
import { ArrowRight, Phone, CheckCircle, Shield, FileText, Award, Building, Landmark } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import QuoteModal from '../components/QuoteModal';

const certifications = [
  {
    icon: <Building size={28} className="text-eco-lime" />,
    title: 'CIPC Registration',
    subtitle: 'Companies and Intellectual Property Commission',
    desc: 'EcoAxis is fully registered with CIPC under registration number 2026/441406/07. This confirms our legal existence as a registered South African company, verified through the official companies registry.',
    details: ['Registration Number: 2026/441406/07', 'Registered entity type: Private Company (Pty) Ltd', 'Verified through CIPC online portal', 'Annual returns maintained'],
  },
  {
    icon: <Landmark size={28} className="text-eco-lime" />,
    title: 'SARS Tax Compliance',
    subtitle: 'South African Revenue Service',
    desc: 'We maintain full tax compliance with SARS, ensuring all obligations are met and up to date. Our tax clearance status is current and available for verification.',
    details: ['Full tax compliance status maintained', 'Up-to-date with all SARS obligations', 'Tax clearance certificate available on request', 'PAYE and VAT registered and compliant'],
  },
  {
    icon: <Shield size={28} className="text-eco-lime" />,
    title: 'B-BBEE Level 1 Contributor',
    subtitle: 'Broad-Based Black Economic Empowerment',
    desc: 'EcoAxis is a Level 1 B-BBEE Contributor, demonstrating our commitment to inclusive economic growth and transformation. Our B-BBEE status enhances procurement recognition and positions us as a preferred supplier for both public and private sector clients.',
    details: ['Level 1 B-BBEE Contributor','125% B-BBEE Procurement Recognition', 'Eligible for government and SOE tenders', 'Verification certificate available for audits'],
  },
  {
    icon: <FileText size={28} className="text-eco-lime" />,
    title: 'CSD Registration',
    subtitle: 'Central Supplier Database',
    desc: 'We are registered on the National Treasury Central Supplier Database, the mandatory supplier database for all government procurement in South Africa.',
    details: ['Registered on National Treasury CSD', 'Supplier number available for tender documents', 'All compliance indicators maintained', 'Procurement-ready for government contracts'],
  },
  {
    icon: <Award size={28} className="text-eco-lime" />,
    title: 'COIDA Registration',
    subtitle: 'Compensation for Occupational Injuries & Diseases Act',
    desc: 'EcoAxis is registered under COIDA. This ensures our employees are covered for workplace injuries and demonstrates our commitment to worker safety.',
    details: ['COIDA CF Registration', 'Employee injury coverage in place', 'Letter of good standing available', 'Annual assessments maintained'],
  },
];

const tenderChecklist = [
  { item: 'CIPC Registration Certificate', status: 'Verified', note: '2026/441406/07' },
  { item: 'SARS Tax Clearance Certificate', status: 'Current', note: 'Available on request' },
  { item: 'B-BBEE Certificate / Affidavit', status: 'Compliant', note: 'Verification available' },
  { item: 'CSD Supplier Registration', status: 'Active', note: 'National Treasury database' },
  { item: 'COIDA Letter of Good Standing', status: 'Active', note: 'CF 990001634449' },
  { item: 'VAT Registration', status: 'Registered', note: 'SARS registered' },
  { item: 'Business Address Proof', status: 'Available', note: 'Makushu, Limpopo' },
  { item: 'Directors / Member IDs', status: 'On File', note: 'Available for verification' },
];

export default function Compliance() {
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <>
      <section className="page-hero">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute right-[5%] top-1/2 -translate-y-1/2 opacity-[0.07] hidden xl:block pointer-events-none">
          <img src="/mascot.png" alt="" aria="true" className="w-auto h-auto" />
        </div>
        <div className="max-w-6xl mx-auto px-5 md:px-10 relative z-10">
          <p className="eyebrow">Trust & Verification</p>
          <h1 className="font-display text-[clamp(3rem,6vw,5.5rem)] font-black text-white uppercase leading-none tracking-tight mb-4">
            Compliance &<br /><span className="text-eco-lime">Certifications</span>
          </h1>
          <p className="text-eco-mist text-lg font-light leading-relaxed max-w-2xl">
            EcoAxis maintains full regulatory compliance across all South African business and environmental legislation — verified, documented, and available for your procurement process.
          </p>
        </div>
      </section>

      <section className="section-pad bg-eco-deepest">
        <div className="section-inner">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="eyebrow justify-center">Verified Compliance</p>
              <h2 className="section-title">Our Certifications & Registrations</h2>
              <p className="section-desc mx-auto">Every certification is current, verified and available for your compliance verification and tender documentation.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, i) => (
              <ScrollReveal key={cert.title} delay={i * 70}>
                <div className="card-dark h-full flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-eco-lime/10 border border-eco-lime/30 flex items-center justify-center flex-shrink-0">{cert.icon}</div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-eco-lime uppercase tracking-wide">{cert.title}</h3>
                      <p className="text-eco-muted text-xs">{cert.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-eco-mist text-sm leading-relaxed mb-4 flex-grow">{cert.desc}</p>
                  <div className="flex flex-col gap-2">
                    {cert.details.map((d) => (
                      <div key={d} className="flex items-center gap-2 text-sm text-eco-muted">
                        <CheckCircle size={12} className="text-eco-lime flex-shrink-0" />{d}
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-eco-forest">
        <div className="section-inner">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <ScrollReveal direction="left">
              <p className="eyebrow">Tender Ready</p>
              <h2 className="section-title mb-5">Government Tender Checklist</h2>
              <p className="text-eco-mist text-sm leading-relaxed mb-6">
                All compliance documents required for government and public sector procurement are maintained and available. EcoAxis is procurement-ready for any tender or RFQ process.
              </p>
              <div className="flex flex-col gap-3">
                {tenderChecklist.map((item) => (
                  <div key={item.item} className="flex items-center gap-3 bg-eco-dark border border-eco-lime/10 rounded-lg px-4 py-3">
                    <CheckCircle size={16} className="text-eco-lime flex-shrink-0" />
                    <div className="flex-grow">
                      <span className="text-eco-mist text-sm font-medium">{item.item}</span>
                    </div>
                    <span className="text-xs font-bold tracking-wider text-eco-lime uppercase bg-eco-lime/10 px-2 py-0.5 rounded">{item.status}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="card-dark">
                <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide mb-4">Need Compliance Documentation?</h3>
                <p className="text-eco-mist text-sm leading-relaxed mb-6">
                  We provide all compliance certificates, registration documents and verification letters for your procurement and audit processes. Contact us to request specific documentation.
                </p>
                <div className="flex flex-col gap-3">
                  <button onClick={() => setQuoteOpen(true)} className="btn-primary justify-center">Request Documentation <ArrowRight size={14} /></button>
                  <a href="tel:+27715178696" className="btn-secondary justify-center"><Phone size={14} />Call +27 71 517 8696</a>
                  <a href="mailto:info@ecoaxisgroup.co.za" className="text-eco-lime text-sm font-medium text-center hover:underline">info@ecoaxisgroup.co.za</a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-eco-deepest">
        <div className="section-inner">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="eyebrow justify-center">Our Commitment</p>
              <h2 className="section-title">Why Compliance Matters</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Legal Protection', desc: 'Working with a fully compliant provider protects your company from legal risk, penalties and procurement disqualification.' },
              { title: 'Audit Readiness', desc: 'Full documentation means your operations are always audit-ready — no scrambling for certificates when inspectors arrive.' },
              { title: 'Tender Eligibility', desc: 'Our CSD registration, B-BBEE compliance and tax clearance mean we qualify for government and SOE procurement processes.' },
              { title: 'Environmental Law', desc: 'Strict compliance with South African environmental legislation ensures your operations meet every regulatory requirement.' },
              { title: 'Worker Safety', desc: 'COIDA registration and safety compliance means our teams and your sites are covered for workplace incidents.' },
              { title: 'Peace of Mind', desc: 'Knowing every service is delivered by a verified, registered company lets you focus on your core operations.' },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 60}>
                <div className="bg-eco-forest border border-eco-lime/10 rounded-lg p-6 hover:border-eco-lime/30 transition-all duration-300 h-full">
                  <h4 className="font-display text-lg font-bold text-eco-lime uppercase tracking-wide mb-3">{item.title}</h4>
                  <p className="text-eco-muted text-sm leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad text-center" style={{ background: 'linear-gradient(135deg, #0d2818 0%, #1a4a32 100%)' }}>
        <div className="max-w-2xl mx-auto px-5">
          <ScrollReveal>
            <p className="eyebrow justify-center">Ready to Verify?</p>
            <h2 className="section-title mb-4">Request Compliance Documentation</h2>
            <p className="section-desc mx-auto mb-8">We provide all certificates and registration documents for your procurement and audit processes.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <button onClick={() => setQuoteOpen(true)} className="btn-primary">Request Documentation <ArrowRight size={14} /></button>
              <a href="tel:+27715178696" className="btn-secondary"><Phone size={14} />Call Now</a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <QuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
