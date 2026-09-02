import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { useLanguage } from '../../contexts/LanguageContext';
import { Menu, X } from 'lucide-react';
import logoAbs from '../icons/logo-abs.png';

export function Navbar() {
  const { t, language, setLanguage } = useLanguage();
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = () => {
    setLanguage(language === 'fr' ? 'en' : 'fr');
  };

  const navLinks = [
    { href: '/', label: t('nav.home')},
    { href: '/a-propos', label: t('nav.about')},
    { href: '/services', label: t('nav.services')},
    { href: '/contact', label: t('nav.contact')},
  ];

  return (
      <header
          className={`fixed top-0 w-full z-50 transition-all duration-300 ${
              scrolled ? 'bg-primary shadow-md py-3' : 'bg-primary/95 backdrop-blur-md py-5'
          }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <img
                src={logoAbs}
                alt="Groupe Alef Business Services"
                className="w-10 h-10 object-contain group-hover:scale-105 transition-transform"
            />
            <div className="flex flex-col">
              <span className="font-heading font-bold text-white text-lg leading-tight tracking-wide">GROUPE ALEF</span>
              <span className="text-secondary text-[10px] font-semibold tracking-[0.2em] uppercase">Business Services</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    className={`text-sm font-medium transition-colors hover:text-secondary ${
                        location === link.href ? 'text-secondary' : 'text-white/90'
                    }`}
                >
                  {link.label}
                </Link>
            ))}

            <button
                onClick={toggleLang}
                className="flex items-center gap-2 text-sm font-bold text-white/90 hover:text-secondary transition-colors border border-white/20 rounded-full px-3 py-1 hover:border-secondary"
            >
              {language === 'fr' ? 'FR' : 'EN'}
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
            <div className="md:hidden absolute top-full left-0 w-full bg-primary border-t border-white/10 py-4 shadow-lg flex flex-col px-4 animate-in slide-in-from-top-2">
              {navLinks.map((link) => (
                  <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`py-3 text-base font-medium border-b border-white/5 ${
                          location === link.href ? 'text-secondary' : 'text-white'
                      }`}
                  >
                    {link.label}
                  </Link>
              ))}
              <button
                  onClick={() => { toggleLang(); setMobileMenuOpen(false); }}
                  className="mt-4 bg-white/10 text-white rounded-lg py-3 text-center font-bold"
              >
                {language === 'fr' ? 'Passer en Anglais (EN)' : 'Switch to French (FR)'}
              </button>
            </div>
        )}
      </header>
  );
}