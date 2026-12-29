import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import logoAbs from '../icons/logo-abs.png';

export function Navbar() {
  const { t, language, setLanguage } = useLanguage();
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  const links = [
    { href: '/', label: t('nav.home') },
    { href: '/a-propos', label: t('nav.about') },
    { href: '/services', label: t('nav.services') },
    { href: '/contact', label: t('nav.contact') },
  ];
  const linkClass = (href: string) =>
    `border-b py-2 text-sm font-semibold ${location === href ? 'border-secondary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'}`;
  const langButton = (
    <button type="button" onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')} className="min-h-11 rounded-sm border border-border px-4 text-sm font-bold hover:border-primary">
      {language === 'fr' ? 'EN' : 'FR'}
    </button>
  );

  return (
    <header className="fixed top-0 z-50 w-full border-b border-border bg-background">
      <div className="mx-auto flex h-16 md:h-20 max-w-[1320px] items-center justify-between px-5 sm:px-9 lg:px-12">
        <Link href="/" className="flex items-center gap-2.5">
          <img src={logoAbs} alt="" className="size-11 object-contain" />
          <span>
            <span className="block font-heading text-[22px] font-medium leading-none">Groupe Alef</span>
            <span className="block text-sm text-muted-foreground">Business Services</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map(({ href, label }) => <Link key={href} href={href} className={linkClass(href)}>{label}</Link>)}
          {langButton}
        </nav>

        <button type="button" className="p-2 md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
          <nav className="flex max-h-[calc(100dvh-4rem)] flex-col items-stretch gap-2 overflow-y-auto border-t border-border bg-background px-5 py-4 md:hidden">
          {links.map(({ href, label }) => <Link key={href} href={href} onClick={() => setOpen(false)} className={linkClass(href)}>{label}</Link>)}
          {langButton}
        </nav>
      )}
    </header>
  );
}