import { useState } from 'react';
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
  MusicIcon, CalendarIcon
} from '../components/icons/ServiceIcons';

export default function Services() {
  const { t } = useLanguage();

  const categories = [
    {
      id: 'mobility',
      title: t('cat.mobility' as TranslationKey),
      services: [
        { id: 'voyage', title: t('srv.voyage' as TranslationKey), desc: t('srv.voyage.desc' as TranslationKey), icon: GlobeIcon },
        { id: 'location', title: t('srv.location' as TranslationKey), desc: t('srv.location.desc' as TranslationKey), icon: CarIcon },
        { id: 'logistique', title: t('srv.logistique' as TranslationKey), desc: t('srv.logistique.desc' as TranslationKey), icon: TruckIcon },
        { id: 'transit', title: t('srv.transit' as TranslationKey), desc: t('srv.transit.desc' as TranslationKey), icon: PlaneIcon },
        { id: 'shipping', title: t('srv.shipping' as TranslationKey), desc: t('srv.shipping.desc' as TranslationKey), icon: ShipIcon },
      ]
    },
    {
      id: 'training',
      title: t('cat.training' as TranslationKey),
      services: [
        { id: 'training', title: t('srv.training' as TranslationKey), desc: t('srv.training.desc' as TranslationKey), icon: BookIcon },
        { id: 'dev_personnel', title: t('srv.dev_personnel' as TranslationKey), desc: t('srv.dev_personnel.desc' as TranslationKey), icon: TargetIcon },
        { id: 'sport', title: t('srv.sport' as TranslationKey), desc: t('srv.sport.desc' as TranslationKey), icon: DumbbellIcon },
      ]
    },
    {
      id: 'commerce',
      title: t('cat.commerce' as TranslationKey),
      services: [
        { id: 'commerce', title: t('srv.commerce' as TranslationKey), desc: t('srv.commerce.desc' as TranslationKey), icon: ShoppingBagIcon },
        { id: 'textile', title: t('srv.textile' as TranslationKey), desc: t('srv.textile.desc' as TranslationKey), icon: ScissorsIcon },
        { id: 'pharma', title: t('srv.pharma' as TranslationKey), desc: t('srv.pharma.desc' as TranslationKey), icon: FlaskIcon },
      ]
    },
    {
      id: 'btp',
      title: t('cat.btp' as TranslationKey),
      services: [
        { id: 'btp', title: t('srv.btp' as TranslationKey), desc: t('srv.btp.desc' as TranslationKey), icon: BuildingIcon },
        { id: 'immo', title: t('srv.immo' as TranslationKey), desc: t('srv.immo.desc' as TranslationKey), icon: HardHatIcon },
        { id: 'materiaux', title: t('srv.materiaux' as TranslationKey), desc: t('srv.materiaux.desc' as TranslationKey), icon: PickaxeIcon },
      ]
    },
    {
      id: 'business',
      title: t('cat.business' as TranslationKey),
      services: [
        { id: 'prestation', title: t('srv.prestation' as TranslationKey), desc: t('srv.prestation.desc' as TranslationKey), icon: UsersIcon },
        { id: 'cabinet', title: t('srv.cabinet' as TranslationKey), desc: t('srv.cabinet.desc' as TranslationKey), icon: BriefcaseIcon },
        { id: 'secretariat', title: t('srv.secretariat' as TranslationKey), desc: t('srv.secretariat.desc' as TranslationKey), icon: PrinterIcon },
      ]
    },
    {
      id: 'env',
      title: t('cat.env' as TranslationKey),
      services: [
        { id: 'agri', title: t('srv.agri' as TranslationKey), desc: t('srv.agri.desc' as TranslationKey), icon: LeafIcon },
        { id: 'entretien', title: t('srv.entretien' as TranslationKey), desc: t('srv.entretien.desc' as TranslationKey), icon: ScissorsYardIcon },
        { id: 'dechets', title: t('srv.dechets' as TranslationKey), desc: t('srv.dechets.desc' as TranslationKey), icon: TrashIcon },
      ]
    },
    {
      id: 'events',
      title: t('cat.events' as TranslationKey),
      services: [
        { id: 'event', title: t('srv.event' as TranslationKey), desc: t('srv.event.desc' as TranslationKey), icon: CalendarIcon },
        { id: 'art', title: t('srv.art' as TranslationKey), desc: t('srv.art.desc' as TranslationKey), icon: MusicIcon },
      ]
    }
  ];

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };

  const itemFade = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
  };

  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-primary text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#061A3F] opacity-90 z-0"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-4"
          >
            {t('nav.services' as TranslationKey)}
          </motion.h1>
          <div className="w-20 h-1.5 bg-secondary mx-auto rounded-full mb-6"></div>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">
            {t('services.subtitle' as TranslationKey)}
          </p>
        </div>
      </section>

      {/* Téléchargement du catalogue */}
      <div className="bg-secondary text-primary py-4 sticky top-16 md:top-20 z-40 shadow-sm">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-center items-center gap-4">
          <span className="font-bold text-sm md:text-base">
            {t('language') === 'en' 
              ? 'Want the full overview of our offerings?' 
              : 'Envie d\'avoir une vue d\'ensemble de nos offres ?'}
          </span>
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); alert('Catalogue PDF en cours de préparation / PDF Catalog coming soon'); }}
            className="bg-primary text-white text-sm font-bold px-6 py-2 rounded-full hover:bg-[#061A3F] transition-colors flex items-center gap-2 shadow-lg"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            {t('services.download_catalog' as TranslationKey)}
          </a>
        </div>
      </div>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          {categories.map((cat, idx) => (
            <div key={cat.id} className="mb-20 last:mb-0 pt-4" id={cat.id}>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-1 bg-secondary rounded-r-full"></div>
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary">{cat.title}</h2>
              </div>
              
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {cat.services.map((srv) => {
                  const Icon = srv.icon;
                  return (
                    <motion.div 
                      key={srv.id}
                      variants={itemFade}
                      className="bg-white border border-slate-100 p-6 rounded-xl shadow-sm hover:shadow-lg hover:border-secondary transition-all duration-300 group flex flex-col h-full"
                    >
                      <div className="w-12 h-12 bg-slate-50 text-primary rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-secondary transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-heading font-bold text-slate-800 mb-2 group-hover:text-primary transition-colors">
                        {srv.title}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                        {srv.desc}
                      </p>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
