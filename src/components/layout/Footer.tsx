import { Link } from 'wouter';
import { useLanguage } from '../../contexts/LanguageContext';

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#061A3F] text-white pt-16 pb-8 border-t-[4px] border-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center font-heading font-bold text-primary text-xl">
                ABS
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-white text-lg leading-tight tracking-wide">GROUPE ALEF</span>
                <span className="text-secondary text-[10px] font-semibold tracking-[0.2em] uppercase">Business Services</span>
              </div>
            </Link>
            <p className="text-white/70 text-sm mb-6 max-w-sm">
              TRANSPARENCE · EXCELLENCE · BIENVEILLANCE
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-4 text-secondary">Navigation</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-white/70 hover:text-white transition-colors">{t('nav.home')}</Link></li>
              <li><Link href="/a-propos" className="text-white/70 hover:text-white transition-colors">{t('nav.about')}</Link></li>
              <li><Link href="/services" className="text-white/70 hover:text-white transition-colors">{t('nav.services')}</Link></li>
              <li><Link href="/contact" className="text-white/70 hover:text-white transition-colors">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-4 text-secondary">{t('contact.info.title')}</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <span className="block text-white/50 text-xs uppercase tracking-wider mb-1">{t('contact.info.email')}</span>
                <a href="mailto:alefbusinessservices@gmail.com" className="hover:text-secondary transition-colors">alefbusinessservices@gmail.com</a>
              </li>
              <li>
                <span className="block text-white/50 text-xs uppercase tracking-wider mb-1">{t('contact.info.phone')}</span>
                <a href="tel:+242069206124" className="block hover:text-secondary transition-colors">069206124</a>
                <a href="tel:+242053982931" className="block hover:text-secondary transition-colors">053982931</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-4 text-secondary">{t('contact.info.social')}</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="https://wa.me/242069206124" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#25D366] transition-colors flex items-center gap-2">WhatsApp</a></li>
              <li><a href="#" className="text-white/70 hover:text-[#1877F2] transition-colors flex items-center gap-2">Facebook (Groupe ABS)</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors flex items-center gap-2">TikTok (@groupeabs)</a></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>&copy; {currentYear} {t('footer.company')}. {t('footer.rights')}</p>
          <div className="flex gap-4">
            <span className="text-secondary font-medium tracking-widest text-xs uppercase">Transparence</span>
            <span>&middot;</span>
            <span className="text-secondary font-medium tracking-widest text-xs uppercase">Excellence</span>
            <span>&middot;</span>
            <span className="text-secondary font-medium tracking-widest text-xs uppercase">Bienveillance</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
