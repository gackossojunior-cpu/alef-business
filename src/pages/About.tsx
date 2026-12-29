import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, Heart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const content = {
  fr: {
    story: 'Portés par une vision dynamique de l’entrepreneuriat africain, nous avons bâti un écosystème couvrant les secteurs essentiels de l’économie moderne : de la mobilité à la formation, en passant par l’immobilier, le commerce et les services environnementaux.',
    commitment: 'Notre engagement',
    slogan: 'Construire l’avenir des services en Afrique, ensemble.',
    values: [
      'Nous agissons avec une clarté totale : des prix honnêtes, des démarches intègres et une communication franche avec nos partenaires et clients.',
      'Nous recherchons la qualité dans tout ce que nous faisons et visons les standards les plus élevés.',
      'Nous respectons chacun, soutenons nos collaborateurs et souhaitons sincèrement la réussite de nos clients et partenaires.',
    ],
  },
  en: {
    story: 'Driven by a dynamic vision of African entrepreneurship, we have built an ecosystem covering the essential sectors of the modern economy: from mobility to training, through real estate, trade and environmental services.',
    commitment: 'Our commitment',
    slogan: 'Building the future of services in Africa, together.',
    values: [
      'We act with total clarity: honest prices, fair processes and frank communication with our partners and clients.',
      'We pursue quality in everything we do and aim for the highest standards.',
      'We respect individuals, support our employees and sincerely want our clients and partners to succeed.',
    ],
  },
};

const values = [
  { key: 'hero.title', Icon: ShieldCheck, color: 'bg-blue-700 text-white' },
  { key: 'hero.title2', Icon: Sparkles, color: 'bg-amber-400 text-slate-900' },
  { key: 'hero.title3', Icon: Heart, color: 'bg-rose-700 text-white' },
] as const;

export default function About() {
  const { t, language } = useLanguage();
  const c = content[language === 'en' ? 'en' : 'fr'];

  return (
    <div>
      <section className="bg-primary text-white py-16 text-center">
        <h1 className="text-5xl md:text-6xl font-semibold">{t('nav.about')}</h1>
      </section>

      <section className="container mx-auto px-4 max-w-4xl py-16">
        <h2 className="text-4xl font-semibold text-primary mb-6">{t('about.teaser.title')}</h2>
        <p className="text-lg leading-relaxed text-muted-foreground">{t('about.teaser.desc')}</p>
        <blockquote className="my-10 rounded-lg bg-secondary p-8 font-heading text-2xl font-semibold text-primary">
          {t('about.teaser.ambition')}
        </blockquote>
        <p className="text-lg leading-relaxed text-muted-foreground">{c.story}</p>
      </section>

      <section className="bg-muted py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-4xl font-semibold text-primary text-center mb-10">{c.commitment}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {values.map(({ key, Icon, color }, i) => (
              <motion.article
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-3d shine rounded-lg border border-border bg-card p-8 text-center"
              >
                <div className={`mx-auto mb-5 flex size-16 items-center justify-center rounded-full ${color}`}>
                  <Icon size={30} />
                </div>
                <h3 className="text-2xl font-semibold mb-3">{t(key).replace('.', '')}</h3>
                <p className="leading-relaxed text-muted-foreground">{c.values[i]}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary text-white py-20">
        <p className="mx-auto max-w-3xl px-4 text-center font-heading text-3xl md:text-5xl font-semibold leading-tight">
          {c.slogan}
        </p>
      </section>
    </div>
  );
}