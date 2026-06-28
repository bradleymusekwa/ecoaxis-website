import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe, ArrowRight } from 'lucide-react';

const services = [
  { label: 'Diesel & Fuel Supply', path: '/services/diesel-fuel' },
  { label: 'Industrial Lubricants', path: '/services/lubricants' },
  { label: 'Waste Management', path: '/services/waste-management' },
  { label: 'Used Oil Disposal', path: '/services/used-oil-disposal' },
];

const pages = [
  { label: 'About Us', path: '/about' },
  { label: 'Industries We Serve', path: '/industries' },
  { label: 'Compliance & Certifications', path: '/compliance' },
  { label: 'Environmental Solutions', path: '/environmental' },
  { label: 'Contact Us', path: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-eco-deepest border-t border-eco-lime/10">
      {/* CTA banner */}
      <div className="px-5 md:px-10 py-12" style={{ background: 'linear-gradient(135deg, #0d2818 0%, #1a4a32 100%)' }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-3xl font-black text-white uppercase tracking-wide">Ready to Partner with EcoAxis?</h3>
            <p className="text-eco-muted text-sm mt-1">Get a free, no-obligation quote for your industrial service needs.</p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <a href="tel:+27715178696" className="btn-secondary whitespace-nowrap"><Phone size={14} />Call Now</a>
            <Link to="/contact" className="btn-primary whitespace-nowrap">Get a Quote<ArrowRight size={14} /></Link>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="px-5 md:px-10 py-14">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img src="/1482.png" alt="EcoAxis Compliance Group" className="h-12 w-auto" />
              <div>
                <div className="font-display text-xl font-black text-white tracking-wider leading-none">ECO<span className="text-eco-lime">AXIS</span></div>
                <div className="text-[9px] font-semibold text-eco-muted tracking-[0.15em] uppercase mt-0.5">Compliance Group</div>
              </div>
            </Link>
            <p className="text-eco-muted text-sm leading-relaxed mb-4">Solutions Today, Sustainability Tomorrow. South Africa's trusted industrial and environmental services partner.</p>
            <div className="flex flex-wrap gap-2">
              {['CIPC', 'SARS', 'B-BBEE', 'CSD', 'COIDA'].map((c) => (
                <span key={c} className="text-[10px] font-bold tracking-widest text-eco-muted border border-eco-lime/20 px-2 py-1 rounded-sm">{c}</span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold tracking-widest text-white uppercase mb-4">Our Services</h4>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.path}>
                  <Link to={s.path} className="text-eco-muted text-sm hover:text-eco-lime transition-colors flex items-center gap-1.5">
                    <ArrowRight size={11} className="text-eco-lime/50" />{s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold tracking-widest text-white uppercase mb-4">Company</h4>
            <ul className="space-y-2">
              {pages.map((p) => (
                <li key={p.path}>
                  <Link to={p.path} className="text-eco-muted text-sm hover:text-eco-lime transition-colors flex items-center gap-1.5">
                    <ArrowRight size={11} className="text-eco-lime/50" />{p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold tracking-widest text-white uppercase mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Phone size={13} className="text-eco-lime mt-0.5 flex-shrink-0" />
                <div>
                  {['+27 71 517 8696', '+27 69 708 1778', '+27 78 713 8860'].map((n, i) => (
                    <a key={i} href={`tel:${n.replace(/\s/g, '')}`} className="text-eco-muted text-sm hover:text-eco-lime transition-colors block">{n}</a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={13} className="text-eco-lime mt-0.5 flex-shrink-0" />
                <a href="mailto:info@ecoaxisgroup.co.za" className="text-eco-muted text-sm hover:text-eco-lime transition-colors">info@ecoaxisgroup.co.za</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe size={13} className="text-eco-lime mt-0.5 flex-shrink-0" />
                <span className="text-eco-muted text-sm">www.ecoaxisgroup.co.za</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={13} className="text-eco-lime mt-0.5 flex-shrink-0" />
                <span className="text-eco-muted text-sm">Makushu, Limpopo<br />South Africa — Nationally</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-eco-lime/10 px-5 md:px-10 py-5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-eco-muted text-xs">© {new Date().getFullYear()} EcoAxis Compliance Group (Pty) Ltd &nbsp;|&nbsp; CIPC Reg: 2026/441406/07 &nbsp;|&nbsp; Makushu, Limpopo</p>
          <p className="text-eco-muted/50 text-xs">Solutions Today, Sustainability Tomorrow.</p>
        </div>
      </div>
    </footer>
  );
}
