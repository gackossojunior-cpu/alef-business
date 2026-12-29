import { Link } from 'wouter';
import { useLanguage } from '../../contexts/LanguageContext';

export function Footer() {
  const { t } = useLanguage();
  const links = [
    ['/', t('nav.home')],
    ['/a-propos', t('nav.about')],
    ['/services', t('nav.services')],
    ['/contact', t('nav.contact')],
  ];

  return (
    <footer className="border-t-4 border-secondary bg-primary text-white">
      <div className="mx-auto grid max-w-[1320px] gap-8 px-5 py-10 sm:px-9 md:grid-cols-3 lg:px-12">
        <div>
          <p className="font-heading text-2xl font-medium">Groupe Alef</p>
          <p className="text-sm text-muted-foreground">Business Services</p>
        </div>
        <nav className="flex flex-col items-start gap-2 text-sm font-semibold">
          {links.map(([href, label]) => <Link key={href} href={href} className="hover:underline">{label}</Link>)}
        </nav>
        <div className="flex flex-col items-start gap-2 text-sm">
          <p className="font-bold">{t('contact.info.title')}</p>
          <a href="mailto:alefbusinessservices@gmail.com" className="break-all hover:underline">alefbusinessservices@gmail.com</a>
          <a href="tel:+242069206124" className="hover:underline">+242 06 920 61 24</a>
          <a href="tel:+242053982931" className="hover:underline">+242 05 398 29 31</a>
          <a href="https://wa.me/242069206124" target="_blank" rel="noopener noreferrer" className="hover:underline">WhatsApp</a>
        </div>
      </div>
      <p className="border-t border-white/70 py-4 text-center text-sm text-white/70">
        © {new Date().getFullYear()} {t('footer.company')}. {t('footer.rights')}
      </p>
    </footer>
  );
}