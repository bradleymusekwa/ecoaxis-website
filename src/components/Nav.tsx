import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  {
    label: 'Services', path: '/services',
    children: [
      { label: 'Diesel & Fuel Supply', path: '/services/diesel-fuel' },
      { label: 'Industrial Lubricants', path: '/services/lubricants' },
      { label: 'Waste Management', path: '/services/waste-management' },
      { label: 'Used Oil Disposal', path: '/services/used-oil-disposal' },
    ],
  },
  { label: 'Industries', path: '/industries' },
  { label: 'Compliance', path: '/compliance' },
  { label: 'Environmental', path: '/environmental' },
  { label: 'Contact', path: '/contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[900] transition-all duration-300
           ${
            scrolled
              ? "bg-eco-deepest shadow-2xl border-b border-eco-lime/10"
              : "bg-eco-deepest border-b border-eco-lime/10"
                }`}
        style={{ height: '68px' }}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-full flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <img src="/1482.png" alt="EcoAxis Compliance Group" className="h-10 w-auto" />
            <div className="hidden sm:block">
              <div className="font-display text-base font-black text-white tracking-wider leading-none">
                ECO<span className="text-eco-lime">AXIS</span>
              </div>
              <div className="text-[9px] font-semibold text-eco-muted tracking-[0.15em] uppercase leading-none mt-0.5">
                Compliance Group
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <li key={link.path} className="relative group">
                  <button className={`flex items-center gap-1 px-3 py-2 text-sm font-medium tracking-wide transition-colors duration-200 rounded-sm ${isActive(link.path) ? 'text-eco-lime' : 'text-eco-mist hover:text-eco-lime'}`}>
                    {link.label}
                    <ChevronDown size={13} className="transition-transform group-hover:rotate-180" />
                  </button>
                  <div className="absolute top-full left-0 mt-1 min-w-[220px] bg-eco-forest border border-eco-lime/15 rounded-lg shadow-2xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0">
                    <Link to={link.path} className="block px-4 py-3 text-sm text-eco-mist hover:text-eco-lime hover:bg-eco-lime/5 border-b border-eco-lime/10 font-semibold transition-colors">
                      All Services
                    </Link>
                    {link.children.map((child) => (
                      <Link key={child.path} to={child.path} className="block px-4 py-2.5 text-sm text-eco-muted hover:text-eco-lime hover:bg-eco-lime/5 transition-colors">
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </li>
              ) : (
                <li key={link.path}>
                  <Link to={link.path} className={`px-3 py-2 text-sm font-medium tracking-wide transition-colors duration-200 rounded-sm inline-block ${isActive(link.path) ? 'text-eco-lime' : 'text-eco-mist hover:text-eco-lime'}`}>
                    {link.label}
                  </Link>
                </li>
              )
            )}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:+27715178696" className="flex items-center gap-1.5 text-sm text-eco-muted hover:text-eco-lime transition-colors">
              <Phone size={14} />
              <span className="font-medium">+27 71 517 8696</span>
            </a>
            <Link to="/contact" className="btn-primary text-sm px-5 py-2.5">
              Request a Quote
            </Link>
          </div>

          {/* Mobile toggle */}
          <button className="lg:hidden p-2 text-eco-mist hover:text-eco-lime transition-colors" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[850] bg-eco-deepest pt-[68px] overflow-y-auto lg:hidden">
          <div className="px-5 py-6 flex flex-col gap-1">
            {navLinks.map((link) => (
              <div key={link.path}>
                <Link to={link.path} className={`block px-4 py-3 text-base font-semibold tracking-wide transition-colors border-b border-eco-lime/10 ${isActive(link.path) ? 'text-eco-lime' : 'text-eco-mist hover:text-eco-lime'}`}>
                  {link.label}
                </Link>
                {link.children && (
                  <div className="pl-4">
                    {link.children.map((child) => (
                      <Link key={child.path} to={child.path} className="block px-4 py-2.5 text-sm text-eco-muted hover:text-eco-lime transition-colors border-b border-eco-lime/5">
                        — {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-6 flex flex-col gap-3">
              <a href="tel:+27715178696" className="btn-secondary justify-center">
                <Phone size={15} /> Call +27 71 517 8696
              </a>
              <Link to="/contact" className="btn-primary justify-center">Request a Quote</Link>
            </div>
          </div>
        </div>
      )}

      <div style={{ height: '68px' }} />
    </>
  );
}
