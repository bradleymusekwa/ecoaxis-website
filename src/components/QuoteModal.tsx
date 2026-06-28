import { useEffect, useState, FormEvent } from 'react';
import { X, CheckCircle, AlertCircle } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

const services = ['Diesel & Fuel Supply', 'Industrial Lubricants', 'Waste Management', 'Used Oil Collection & Disposal', 'Multiple Services', 'Other'];

export default function QuoteModal({ isOpen, onClose, preselectedService = '' }: Props) {
  const [formData, setFormData] = useState({ name: '', company: '', phone: '', email: '', service: preselectedService, location: '', message: '', honeypot: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setFormData((f) => ({ ...f, service: preselectedService }));
      setStatus('idle');
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen, preselectedService]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) return;
    setStatus('submitting');
    try {
      const body = new FormData();
      body.append('_subject', `Quote Request – ${formData.service || 'General'} | EcoAxis`);
      body.append('_replyto', formData.email);
      body.append('Full Name', formData.name);
      body.append('Company', formData.company);
      body.append('Phone', formData.phone);
      body.append('Email', formData.email);
      body.append('Service Required', formData.service);
      body.append('Location', formData.location);
      body.append('Message', formData.message);
      const res = await fetch('https://formsubmit.co/info@ecoaxisgroup.co.za', { method: 'POST', body });
      setStatus(res.ok ? 'success' : 'error');
    } catch { setStatus('error'); }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-eco-lime/15">
          <div>
            <h2 className="font-display text-2xl font-black text-white uppercase tracking-wide">Request a Quote</h2>
            <p className="text-eco-muted text-xs mt-0.5">We respond within 2 business hours</p>
          </div>
          <button onClick={onClose} className="p-1.5 text-eco-muted hover:text-eco-lime transition-colors" aria-label="Close"><X size={20} /></button>
        </div>
        <div className="px-6 py-5">
          {status === 'success' ? (
            <div className="flex flex-col items-center py-8 text-center">
              <CheckCircle size={48} className="text-eco-lime mb-4" />
              <h3 className="font-display text-xl font-bold text-white uppercase mb-2">Quote Request Received!</h3>
              <p className="text-eco-muted text-sm">Thank you, <strong className="text-white">{formData.name}</strong>. Our team will contact you within 2 business hours.</p>
              <button onClick={onClose} className="btn-primary mt-6 text-sm px-6 py-2.5">Close</button>
            </div>
          ) : status === 'error' ? (
            <div className="flex flex-col items-center py-8 text-center">
              <AlertCircle size={48} className="text-amber-500 mb-4" />
              <h3 className="font-display text-xl font-bold text-white uppercase mb-2">Submission Failed</h3>
              <p className="text-eco-muted text-sm mb-4">Please email <a href="mailto:info@ecoaxisgroup.co.za" className="text-eco-lime">info@ecoaxisgroup.co.za</a> or call +27 71 517 8696.</p>
              <button onClick={() => setStatus('idle')} className="btn-outline-green text-sm px-5 py-2">Try Again</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input name="honeypot" type="text" value={formData.honeypot} onChange={handleChange} style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="form-label">Full Name *</label><input name="name" type="text" required value={formData.name} onChange={handleChange} className="form-field" placeholder="Your full name" /></div>
                <div><label className="form-label">Company Name *</label><input name="company" type="text" required value={formData.company} onChange={handleChange} className="form-field" placeholder="Your company" /></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="form-label">Phone Number *</label><input name="phone" type="tel" required value={formData.phone} onChange={handleChange} className="form-field" placeholder="+27 ..." /></div>
                <div><label className="form-label">Email Address *</label><input name="email" type="email" required value={formData.email} onChange={handleChange} className="form-field" placeholder="you@company.co.za" /></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Service Required *</label>
                  <select name="service" required value={formData.service} onChange={handleChange} className="form-field">
                    <option value="">Select a service</option>
                    {services.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div><label className="form-label">Location *</label><input name="location" type="text" required value={formData.location} onChange={handleChange} className="form-field" placeholder="City / Province" /></div>
              </div>
              <div><label className="form-label">Message</label><textarea name="message" rows={3} value={formData.message} onChange={handleChange} className="form-field resize-none" placeholder="Describe your requirements..." /></div>
              <button type="submit" disabled={status === 'submitting'} className="btn-primary w-full justify-center">
                {status === 'submitting' ? 'Sending...' : 'Submit Quote Request'}
              </button>
              <p className="text-eco-muted/60 text-xs text-center">By submitting you agree to be contacted by EcoAxis regarding your enquiry.</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
