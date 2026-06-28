import { useState, FormEvent } from 'react';
import { Phone, Mail, MapPin, Clock, ArrowRight, CheckCircle, AlertCircle, Send } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const contactInfo = [
  { icon: <Phone size={20} className="text-eco-lime" />, label: 'Primary Contact', value: '+27 71 517 8696', href: 'tel:+27715178696' },
  { icon: <Phone size={20} className="text-eco-lime" />, label: 'Secondary Contact', value: '+27 69 708 1778', href: 'tel:+27697081778' },
  { icon: <Phone size={20} className="text-eco-lime" />, label: 'Alternative', value: '+27 78 713 8860', href: 'tel:+27787138860' },
  { icon: <Mail size={20} className="text-eco-lime" />, label: 'Email', value: 'info@ecoaxisgroup.co.za', href: 'mailto:info@ecoaxisgroup.co.za' },
  { icon: <MapPin size={20} className="text-eco-lime" />, label: 'Location', value: 'Makushu, Limpopo, South Africa', href: undefined },
];

const hours = [
  { day: 'Monday – Friday', time: '07:00 – 17:00' },
  { day: 'Saturday', time: '08:00 – 13:00' },
  { day: 'Sunday', time: 'Closed' },
  { day: 'Emergency Fuel', time: '24/7 Available' },
];

const serviceOptions = [
  'Diesel & Fuel Supply',
  'Industrial Lubricants',
  'Waste Management',
  'Used Oil Collection & Disposal',
  'Multiple Services',
  'Other / Not Sure',
];

const engagementSteps = [
  { step: '01', title: 'Contact Us', desc: 'Call, email or submit the form below. We respond within 2 business hours.' },
  { step: '02', title: 'Consultation', desc: 'We discuss your requirements, site conditions and compliance needs.' },
  { step: '03', title: 'Quote', desc: 'We provide a competitive, tailored quote with no obligation.' },
  { step: '04', title: 'Deliver', desc: 'Upon acceptance, we mobilise our teams and deliver professional service.' },
];

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function Contact() {
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [form, setForm] = useState({
    name: '', company: '', phone: '', email: '',
    service: '', location: '', message: '', honeypot: '',
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (form.honeypot) return;

    setFormStatus('submitting');
    try {
      const formData = new FormData();
      formData.append('name', form.name);
      formData.append('company', form.company);
      formData.append('phone', form.phone);
      formData.append('email', form.email);
      formData.append('service', form.service);
      formData.append('location', form.location);
      formData.append('message', form.message);
      formData.append('_subject', `EcoAxis Website Enquiry from ${form.name}`);
      formData.append('_captcha', 'false');
      formData.append('_template', 'table');

      const res = await fetch('https://formsubmit.co/ajax/info@ecoaxisgroup.co.za', {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' },
      });

      if (res.ok) {
        setFormStatus('success');
        setForm({ name: '', company: '', phone: '', email: '', service: '', location: '', message: '', honeypot: '' });
      } else {
        setFormStatus('error');
      }
    } catch {
      setFormStatus('error');
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute right-[5%] top-1/2 -translate-y-1/2 opacity-[0.07] hidden xl:block pointer-events-none">
          <img src="/mascot.png" alt="" aria="true" className="w-auto h-auto" />
        </div>
        <div className="max-w-6xl mx-auto px-5 md:px-10 relative z-10">
          <p className="eyebrow">Get In Touch</p>
          <h1 className="font-display text-[clamp(3rem,6vw,5.5rem)] font-black text-white uppercase leading-none tracking-tight mb-4">Contact Us</h1>
          <p className="text-eco-mist text-lg font-light leading-relaxed max-w-2xl">
            Ready to discuss your requirements? Contact EcoAxis for a free, no-obligation consultation. We respond within 2 business hours.
          </p>
        </div>
      </section>

      <section className="section-pad bg-eco-deepest">
        <div className="section-inner">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <ScrollReveal direction="left">
                <p className="eyebrow">Send Us a Message</p>
                <h2 className="section-title mb-6">Request a Quote or Enquiry</h2>

                {formStatus === 'success' ? (
                  <div className="bg-eco-forest border border-eco-lime/30 rounded-lg p-8 text-center">
                    <CheckCircle size={48} className="text-eco-lime mx-auto mb-4" />
                    <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide mb-3">Message Sent!</h3>
                    <p className="text-eco-mist text-sm leading-relaxed mb-4">Thank you for contacting EcoAxis. We will respond within 2 business hours.</p>
                    <button onClick={() => setFormStatus('idle')} className="btn-primary">Send Another Message</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {/* Honeypot */}
                    <input type="text" name="honeypot" value={form.honeypot} onChange={(e) => setForm({ ...form, honeypot: e.target.value })} className="hidden" tabIndex={-1} autoComplete="off" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="form-label">Full Name *</label>
                        <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="form-field" placeholder="Your full name" />
                      </div>
                      <div>
                        <label className="form-label">Company Name *</label>
                        <input type="text" required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="form-field" placeholder="Your company" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="form-label">Phone Number *</label>
                        <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="form-field" placeholder="+27 XX XXX XXXX" />
                      </div>
                      <div>
                        <label className="form-label">Email Address *</label>
                        <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="form-field" placeholder="your@email.com" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="form-label">Service Required *</label>
                        <select required value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="form-field">
                          <option value="">Select a service</option>
                          {serviceOptions.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="form-label">Location / Province</label>
                        <input type="text" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="form-field" placeholder="e.g. Gauteng, Limpopo" />
                      </div>
                    </div>
                    <div>
                      <label className="form-label">Message</label>
                      <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="form-field" placeholder="Tell us about your requirements..." />
                    </div>

                    {formStatus === 'error' && (
                      <div className="flex items-center gap-2 text-red-400 text-sm">
                        <AlertCircle size={16} />
                        Something went wrong. Please try again or contact us directly.
                      </div>
                    )}

                    <button type="submit" disabled={formStatus === 'submitting'} className="btn-primary justify-center">
                      {formStatus === 'submitting' ? 'Sending...' : <>Send Message <Send size={14} /></>}
                    </button>
                  </form>
                )}
              </ScrollReveal>
            </div>

            <div className="lg:col-span-2">
              <ScrollReveal direction="right">
                <div className="card-dark mb-6">
                  <h3 className="font-display text-lg font-bold text-white uppercase tracking-wide mb-5">Contact Information</h3>
                  <div className="flex flex-col gap-4">
                    {contactInfo.map((c) => (
                      <div key={c.label} className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-full bg-eco-lime/10 border border-eco-lime/30 flex items-center justify-center flex-shrink-0">{c.icon}</div>
                        <div>
                          <div className="text-[10px] font-bold tracking-widest text-eco-lime uppercase">{c.label}</div>
                          {c.href ? (
                            <a href={c.href} className="text-eco-mist text-sm hover:text-eco-lime transition-colors">{c.value}</a>
                          ) : (
                            <span className="text-eco-mist text-sm">{c.value}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card-dark">
                  <div className="flex items-center gap-3 mb-5">
                    <Clock size={20} className="text-eco-lime" />
                    <h3 className="font-display text-lg font-bold text-white uppercase tracking-wide">Business Hours</h3>
                  </div>
                  <div className="flex flex-col gap-3">
                    {hours.map((h) => (
                      <div key={h.day} className="flex items-center justify-between border-b border-eco-lime/10 pb-3 last:border-0 last:pb-0">
                        <span className="text-eco-mist text-sm">{h.day}</span>
                        <span className="text-eco-lime text-sm font-bold">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-eco-forest">
        <div className="section-inner">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="eyebrow justify-center">How It Works</p>
              <h2 className="section-title">Our Engagement Process</h2>
              <p className="section-desc mx-auto">From first contact to service delivery — a straightforward, professional process.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {engagementSteps.map((step, i) => (
              <ScrollReveal key={step.step} delay={i * 80}>
                <div className="bg-eco-deepest border border-eco-lime/10 rounded-lg p-6 hover:border-eco-lime/30 transition-all duration-300 text-center">
                  <div className="font-display text-5xl font-black text-eco-lime/15 leading-none mb-3">{step.step}</div>
                  <h3 className="font-display text-lg font-bold text-eco-lime uppercase tracking-wide mb-2">{step.title}</h3>
                  <p className="text-eco-muted text-sm leading-relaxed">{step.desc}</p>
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
              <p className="eyebrow">Direct Contact</p>
              <h2 className="section-title mb-5">Prefer to Call?</h2>
              <p className="text-eco-mist text-sm leading-relaxed mb-6">Our team is available during business hours to discuss your requirements directly. For emergency fuel supply, we're available 24/7.</p>
              <div className="flex flex-col gap-3">
                <a href="tel:+27715178696" className="btn-primary justify-center"><Phone size={14} />+27 71 517 8696</a>
                <a href="https://wa.me/27715178696?text=Hello%20EcoAxis%2C%20I%27d%20like%20to%20enquire%20about%20your%20services." target="_blank" rel="noopener noreferrer" className="btn-secondary justify-center">WhatsApp Us</a>
                <a href="mailto:info@ecoaxisgroup.co.za" className="text-eco-lime text-sm font-medium text-center hover:underline">info@ecoaxisgroup.co.za</a>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="card-dark">
                <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide mb-4">Registration Details</h3>
                <div className="flex flex-col gap-3">
                  {[
                    { label: 'Registered Name', value: 'EcoAxis Compliance Group (Pty) Ltd' },
                    { label: 'CIPC Registration', value: '2026/441406/07' },
                    { label: 'COIDA CF Registration', value: 'Compliant' },
                    { label: 'Location', value: 'Makushu, Limpopo' },
                    { label: 'Operating Area', value: 'National — all SA provinces' },
                  ].map((item) => (
                    <div key={item.label} className="flex flex-col border-b border-eco-lime/10 pb-3 last:border-0 last:pb-0">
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

      <section className="section-pad text-center" style={{ background: 'linear-gradient(135deg, #0d2818 0%, #1a4a32 100%)' }}>
        <div className="max-w-2xl mx-auto px-5">
          <ScrollReveal>
            <p className="eyebrow justify-center">Quick Response</p>
            <h2 className="section-title mb-4">We Respond Within 2 Business Hours</h2>
            <p className="section-desc mx-auto mb-8">Whether you need a quote, compliance documentation, or emergency fuel — EcoAxis is ready to respond.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href="tel:+27715178696" className="btn-primary"><Phone size={14} />Call Now</a>
              <a href="mailto:info@ecoaxisgroup.co.za" className="btn-secondary"><Mail size={14} />Email Us <ArrowRight size={14} /></a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
