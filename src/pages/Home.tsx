import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { PlaneIcon, BuildingIcon, BookIcon, FlaskIcon } from '../components/icons/ServiceIcons';

export default function Home() {
  const { t } = useLanguage();

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#061A3F] to-primary text-white pt-10">
        <div 
          className="absolute inset-0 opacity-10 mix-blend-overlay"
          style={{ background: 'radial-gradient(ellipse at 60% 40%, #F5C400 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, #1a4fa8 0%, transparent 60%)' }}
        ></div>
        
        <div className="container mx-auto px-4 z-10 text-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto space-y-6"
          >
            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-heading font-black tracking-tight leading-tight">
              <span className="block text-white mb-2">{t('hero.title')}</span>
              <span className="block text-secondary mb-2">{t('hero.title2')}</span>
              <span className="block text-white">{t('hero.title3')}</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-lg md:text-2xl text-white/80 max-w-2xl mx-auto font-medium">
              {t('hero.subtitle')}
            </motion.p>
            
            <motion.div variants={fadeIn} className="pt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                href="/services" 
                className="bg-secondary text-primary font-bold px-8 py-4 rounded-md hover:bg-white hover:text-primary transition-all duration-300 shadow-lg shadow-secondary/20 hover:shadow-xl w-full sm:w-auto"
              >
                {t('hero.cta')}
              </Link>
              <Link 
                href="/contact" 
                className="bg-transparent border-2 border-white/30 text-white font-bold px-8 py-4 rounded-md hover:bg-white/10 transition-all duration-300 w-full sm:w-auto"
              >
                {t('hero.cta2')}
              </Link>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-70">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
              className="lg:w-1/2 space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary">
                {t('about.teaser.title')}
              </h2>
              <div className="w-20 h-1.5 bg-secondary rounded-full"></div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t('about.teaser.desc')}
              </p>
              <p className="text-lg text-primary font-medium border-l-4 border-secondary pl-6 italic">
                "{t('about.teaser.ambition')}"
              </p>
              <div className="pt-4">
                <Link 
                  href="/a-propos" 
                  className="inline-flex items-center gap-2 text-primary font-bold hover:text-secondary transition-colors"
                >
                  {t('about.cta')}
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/2"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video md:aspect-[4/3]" style={{ background: 'linear-gradient(135deg, #0A2E6E 0%, #1a4fa8 40%, #F5C400 100%)' }}>
                <div className="absolute inset-0 flex items-center justify-center p-10">
                  <svg viewBox="0 0 400 280" className="w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
                    <rect x="20" y="40" width="160" height="120" rx="8" fill="white" opacity="0.3"/>
                    <rect x="220" y="20" width="160" height="120" rx="8" fill="white" opacity="0.3"/>
                    <rect x="60" y="180" width="280" height="80" rx="8" fill="white" opacity="0.2"/>
                    <circle cx="100" cy="100" r="30" fill="#F5C400" opacity="0.5"/>
                    <circle cx="300" cy="80" r="20" fill="white" opacity="0.4"/>
                    <line x1="100" y1="170" x2="300" y2="170" stroke="white" strokeWidth="2" opacity="0.3"/>
                  </svg>
                </div>
                <div className="absolute inset-0 flex items-end p-8">
                  <div className="text-white">
                    <div className="text-4xl font-bold text-yellow-400 mb-1">ABS</div>
                    <div className="text-sm font-medium opacity-80 uppercase tracking-widest">Groupe Alef Business Services</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-slate-50 border-t border-slate-200/60">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary">
              {t('services.title')}
            </h2>
            <div className="w-20 h-1.5 bg-secondary rounded-full mx-auto"></div>
            <p className="text-muted-foreground text-lg">
              {t('services.subtitle')}
            </p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
          >
            {/* Service Card 1 */}
            <motion.div variants={fadeIn} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-slate-100 group">
              <div className="w-14 h-14 bg-primary/5 text-primary rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-secondary transition-colors">
                <PlaneIcon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-heading font-bold mb-3 text-slate-800">{t('cat.mobility')}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{t('srv.voyage.desc')}</p>
            </motion.div>

            {/* Service Card 2 */}
            <motion.div variants={fadeIn} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-slate-100 group">
              <div className="w-14 h-14 bg-primary/5 text-primary rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-secondary transition-colors">
                <BookIcon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-heading font-bold mb-3 text-slate-800">{t('cat.training')}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{t('srv.training.desc')}</p>
            </motion.div>

            {/* Service Card 3 */}
            <motion.div variants={fadeIn} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-slate-100 group">
              <div className="w-14 h-14 bg-primary/5 text-primary rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-secondary transition-colors">
                <BuildingIcon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-heading font-bold mb-3 text-slate-800">{t('cat.btp')}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{t('srv.btp.desc')}</p>
            </motion.div>

            {/* Service Card 4 */}
            <motion.div variants={fadeIn} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-slate-100 group">
              <div className="w-14 h-14 bg-primary/5 text-primary rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-secondary transition-colors">
                <FlaskIcon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-heading font-bold mb-3 text-slate-800">{t('cat.commerce')}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{t('srv.pharma.desc')}</p>
            </motion.div>
          </motion.div>

          <div className="text-center">
            <Link 
              href="/services" 
              className="inline-block bg-primary text-white font-medium px-8 py-3 rounded hover:bg-[#061A3F] transition-colors"
            >
              {t('services.view_all')}
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center"
          >
            <motion.div variants={fadeIn} className="space-y-2">
              <div className="text-4xl md:text-6xl font-heading font-black text-secondary">20+</div>
              <div className="text-sm md:text-base font-medium uppercase tracking-wider text-white/80">{t('stats.sectors')}</div>
            </motion.div>
            <motion.div variants={fadeIn} className="space-y-2">
              <div className="text-4xl md:text-6xl font-heading font-black text-secondary">3</div>
              <div className="text-sm md:text-base font-medium uppercase tracking-wider text-white/80">{t('stats.markets')}</div>
            </motion.div>
            <motion.div variants={fadeIn} className="space-y-2">
              <div className="text-4xl md:text-6xl font-heading font-black text-secondary">100%</div>
              <div className="text-sm md:text-base font-medium uppercase tracking-wider text-white/80">{t('stats.quality')}</div>
            </motion.div>
            <motion.div variants={fadeIn} className="space-y-2">
              <div className="text-4xl md:text-6xl font-heading font-black text-secondary">+500</div>
              <div className="text-sm md:text-base font-medium uppercase tracking-wider text-white/80">{t('stats.clients')}</div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
