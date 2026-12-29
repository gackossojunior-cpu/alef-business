import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { TranslationKey } from '../lib/translations';
import {
  PlaneIcon, CarIcon, TruckIcon, ShipIcon, GlobeIcon,
  BookIcon, DumbbellIcon, TargetIcon,
  ShoppingBagIcon, ScissorsIcon, FlaskIcon,
  BuildingIcon, PickaxeIcon, HardHatIcon,
  UsersIcon, BriefcaseIcon, PrinterIcon,
  LeafIcon, ScissorsYardIcon, TrashIcon,
  MusicIcon, CalendarIcon,
} from '../components/icons/ServiceIcons';

const categories = [
  { id: 'mobility', color: 'bg-blue-700 text-white', services: [
    ['voyage', PlaneIcon], ['location', CarIcon], ['logistique', TruckIcon], ['transit', GlobeIcon], ['shipping', ShipIcon],
  ] },
  { id: 'training', color: 'bg-teal-700 text-white', services: [
    ['training', BookIcon], ['dev_personnel', TargetIcon], ['sport', DumbbellIcon],
  ] },
  { id: 'commerce', color: 'bg-rose-700 text-white', services: [
    ['commerce', ShoppingBagIcon], ['textile', ScissorsIcon], ['pharma', FlaskIcon],
  ] },
  { id: 'btp', color: 'bg-amber-400 text-slate-900', services: [
    ['btp', BuildingIcon], ['immo', HardHatIcon], ['materiaux', PickaxeIcon],
  ] },
  { id: 'business', color: 'bg-violet-700 text-white', services: [
    ['prestation', UsersIcon], ['cabinet', BriefcaseIcon], ['secretariat', PrinterIcon],
  ] },
  { id: 'env', color: 'bg-green-700 text-white', services: [
    ['agri', LeafIcon], ['entretien', ScissorsYardIcon], ['dechets', TrashIcon],
  ] },
  { id: 'events', color: 'bg-fuchsia-700 text-white', services: [
    ['event', CalendarIcon], ['art', MusicIcon],
  ] },
] as const;

export default function Services() {
  const { t, language } = useLanguage();
  const tr = (key: string) => t(key as TranslationKey);
  const en = language === 'en';
  const message = en ? 'Hello, I would like to receive your catalog.' : 'Bonjour, je souhaite recevoir votre catalogue.';

  return (
    <div className="pb-24">
      <section className="bg-primary text-white py-16 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-semibold">{t('nav.services')}</h1>
          <p className="mt-4 text-lg text-white/85">{t('services.subtitle')}</p>
        </div>
      </section>

      <div className="bg-secondary text-primary py-5">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-center items-center gap-4">
          <span className="font-bold">
            {en ? 'Want the full overview of our offerings?' : 'Envie d’avoir une vue d’ensemble de nos offres ?'}
          </span>
          <a
            href={`https://wa.me/242069206124?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shine btn-3d bg-primary text-white font-bold px-6 py-2.5 rounded-md"
          >
            {en ? 'Request the catalog' : 'Demander le catalogue'}
          </a>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl pt-14">
        <nav className="mb-8 flex gap-2 overflow-x-auto pb-2 md:hidden">
          {categories.map(cat => (
            <a key={cat.id} href={`#${cat.id}`} className={`flex min-h-11 shrink-0 items-center rounded-full px-4 text-sm font-bold ${cat.color}`}>
              {tr(`cat.${cat.id}`)}
            </a>
          ))}
        </nav>
        {categories.map(cat => (
          <section key={cat.id} id={cat.id} className="mb-16 last:mb-0 scroll-mt-24">
            <h2 className="mb-7 text-3xl font-semibold text-primary">{tr(`cat.${cat.id}`)}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cat.services.map(([id, Icon]) => (
                <motion.article
                  key={id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="card-3d shine rounded-lg border border-border bg-card p-4 sm:p-6"
                >
                  <div className={`mb-5 flex size-14 items-center justify-center rounded-lg ${cat.color}`}>
                    <Icon className="size-7" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">{tr(`srv.${id}`)}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{tr(`srv.${id}.desc`)}</p>
                </motion.article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}