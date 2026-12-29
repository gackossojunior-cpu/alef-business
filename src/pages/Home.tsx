import { Link } from 'wouter';
import { ArrowRight, Truck, GraduationCap, ShoppingBag, Building2, Briefcase, Leaf, PartyPopper } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import logoAbs from '../components/icons/logo-abs.png';
import { Tilt } from '@/components/ui/Tilt';

const sectors = [
  { key: 'cat.mobility', Icon: Truck, color: 'bg-blue-700 text-white' },
  { key: 'cat.training', Icon: GraduationCap, color: 'bg-teal-700 text-white' },
  { key: 'cat.commerce', Icon: ShoppingBag, color: 'bg-rose-700 text-white' },
  { key: 'cat.btp', Icon: Building2, color: 'bg-amber-400 text-slate-900' },
  { key: 'cat.business', Icon: Briefcase, color: 'bg-violet-700 text-white' },
  { key: 'cat.env', Icon: Leaf, color: 'bg-green-700 text-white' },
  { key: 'cat.events', Icon: PartyPopper, color: 'bg-fuchsia-700 text-white' },
] as const;

const frame = 'mx-auto w-full max-w-[1320px] px-5 sm:px-9 lg:px-12';
const gold = 'inline-flex min-h-12 items-center gap-3 rounded-md bg-secondary px-6 font-bold text-primary hover:bg-amber-300';

export default function Home() {
  const { t } = useLanguage();

  return (
    <div>
      <section className="bg-primary text-white">
        <div className={`${frame} grid items-center gap-10 py-16 lg:grid-cols-[1.3fr_1fr] lg:py-24`}>
          <div>
            <h1 className="text-5xl font-semibold leading-[0.98] md:text-7xl lg:text-8xl">{t('home.title')}</h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">{t('home.intro')}</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href="/services" className={gold}>{t('services.view_all')} <ArrowRight size={18} /></Link>
              <Link href="/a-propos" className="font-bold underline decoration-secondary decoration-2 underline-offset-8">{t('home.about_link')}</Link>
            </div>
          </div>
          <Tilt>
            <div className="grid aspect-square w-56 place-items-center rounded-full border-[14px] border-secondary bg-white shadow-[0_30px_50px_rgba(0,0,0,0.45)] [transform-style:preserve-3d] sm:w-72 lg:w-80">
              <img src={logoAbs} alt="" className="size-4/5 object-contain [transform:translateZ(50px)]" />
            </div>
          </Tilt>
        </div>
      </section>

      <section className={`${frame} py-16`}>
        <h2 className="text-4xl font-semibold text-primary md:text-5xl">{t('home.offer_title')}</h2>
        <p className="mt-2 text-muted-foreground">{t('home.offer_text')}</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {sectors.map(({ key, Icon, color }) => (
            <li key={key} className="flex justify-center [perspective:800px]">
              <Link href="/services" className={`shine card-3d flex w-full max-w-sm flex-col items-center justify-center gap-3 rounded-lg p-5 text-center sm:max-w-none sm:min-h-40 sm:items-start sm:justify-between sm:p-6 sm:text-left ${color}`}>
                <Icon size={34} className="shrink-0" />
                <span className="font-heading text-xl font-semibold leading-tight sm:text-2xl">{t(key)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-secondary text-primary">
        <div className={`${frame} flex flex-wrap items-center justify-between gap-6 py-12`}>
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold">{t('home.banner_title')}</h2>
            <p className="mt-2 font-medium">{t('home.banner_text')}</p>
          </div>
          <Link href="/contact" className="inline-flex min-h-12 items-center rounded-md bg-primary px-6 font-bold text-white hover:bg-primary/90">{t('hero.cta2')}</Link>
        </div>
      </section>
    </div>
  );
}