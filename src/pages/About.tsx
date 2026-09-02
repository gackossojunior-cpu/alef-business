import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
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
            {t('nav.about')}
          </motion.h1>
          <div className="w-20 h-1.5 bg-secondary mx-auto rounded-full"></div>
        </div>
      </section>

      {/* Story & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="prose prose-lg md:prose-xl prose-slate mx-auto"
          >
            <h2 className="text-3xl font-heading font-bold text-primary text-center mb-8">{t('about.teaser.title')}</h2>
            
            <p className="text-slate-600 leading-relaxed mb-6">
              {t('about.teaser.desc')}
            </p>
            
            <div className="my-12 p-8 bg-slate-50 border-l-4 border-secondary rounded-r-xl shadow-sm">
              <p className="text-xl md:text-2xl text-primary font-heading font-medium italic m-0">
                "{t('about.teaser.ambition')}"
              </p>
            </div>
            
            <p className="text-slate-600 leading-relaxed mb-6">
              {t('language') === 'en' 
                ? 'Driven by a dynamic vision of African entrepreneurship, we have built an ecosystem covering essential sectors of the modern economy: from mobility to training, through real estate, trade, and environmental services.' 
                : 'Portés par une vision dynamique de l\'entrepreneuriat africain, nous avons bâti un écosystème couvrant les secteurs essentiels de l\'économie moderne : de la mobilité à la formation, en passant par l\'immobilier, le commerce et les services environnementaux.'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Engagement / Motto Section */}
      <section className="py-20 bg-slate-50 border-y border-slate-200/60">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold text-primary mb-4">Notre Engagement</h2>
            <div className="w-20 h-1.5 bg-secondary mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-10 rounded-2xl shadow-sm text-center border-t-4 border-primary hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <h3 className="text-2xl font-heading font-bold text-primary mb-4 uppercase tracking-widest text-sm">Transparence</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {t('language') === 'en' 
                  ? 'We act with total clarity. Honesty in our prices, integrity in our processes, and frank communication with our partners and clients.'
                  : 'Nous agissons avec une clarté totale. Honnêteté dans nos prix, intégrité dans nos processus, et communication franche avec nos partenaires et clients.'}
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-10 rounded-2xl shadow-sm text-center border-t-4 border-secondary hover:shadow-md transition-shadow transform md:-translate-y-4"
            >
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
              </div>
              <h3 className="text-2xl font-heading font-bold text-primary mb-4 uppercase tracking-widest text-sm">Excellence</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {t('language') === 'en'
                  ? 'The continuous pursuit of quality in everything we do. We don\'t settle for average; we aim for the highest standards to deliver the best.'
                  : 'La recherche continue de la qualité dans tout ce que nous faisons. Nous ne nous contentons pas de la moyenne ; nous visons les standards les plus élevés pour offrir le meilleur.'}
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white p-10 rounded-2xl shadow-sm text-center border-t-4 border-primary hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              </div>
              <h3 className="text-2xl font-heading font-bold text-primary mb-4 uppercase tracking-widest text-sm">Bienveillance</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {t('language') === 'en'
                  ? 'Respect for individuals, support for our employees, and a sincere desire to see our clients and partners succeed and thrive.'
                  : 'Le respect des individus, le soutien de nos collaborateurs et une volonté sincère de voir nos clients et partenaires réussir et s\'épanouir.'}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Origin Image */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px]" style={{ background: 'linear-gradient(135deg, #0A2E6E 0%, #1a4fa8 50%, #061A3F 100%)' }}>
             <div className="absolute inset-0 opacity-10">
               <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="15" cy="15" r="2" fill="#F5C400"/></pattern></defs><rect width="100%" height="100%" fill="url(#dots)"/></svg>
             </div>
             <div className="absolute inset-0 z-20 flex items-center justify-center p-8">
               <h3 className="text-white text-3xl md:text-5xl font-heading font-bold text-center max-w-2xl leading-tight">
                 {t('language') === 'en' 
                   ? 'Building the future of services in Africa, together.'
                   : 'Construire l\'avenir des services en Afrique, ensemble.'}
               </h3>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
