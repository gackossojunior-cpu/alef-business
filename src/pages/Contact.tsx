import { useState } from 'react';
import { Phone, Mail, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../lib/translations';

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;
const domains = ['cat.mobility', 'cat.training', 'cat.commerce', 'cat.btp', 'cat.business', 'cat.env', 'cat.events', 'contact.form.other'] as const;
const empty = { name: '', email: '', phone: '', service: '', message: '' };
const field = 'mt-2 w-full min-h-12 rounded-md border border-border bg-background px-3.5 py-2.5 text-base outline-none focus:border-primary focus:ring-4 focus:ring-secondary/40';

export default function Contact() {
  const { t } = useLanguage();
  const [data, setData] = useState(empty);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const contacts = [
    { href: 'tel:+242069206124', label: '+242 06 920 61 24', Icon: Phone, color: 'bg-blue-700' },
    { href: 'tel:+242053982931', label: '+242 05 398 29 31', Icon: Phone, color: 'bg-violet-700' },
    { href: 'mailto:alefbusinessservices@gmail.com', label: 'alefbusinessservices@gmail.com', Icon: Mail, color: 'bg-rose-700' },
    { href: 'https://wa.me/242069206124', label: t('contact.info.whatsapp'), Icon: MessageCircle, color: 'bg-green-700' },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
    if (status !== 'sending') setStatus('idle');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const botcheck = (e.currentTarget.elements.namedItem('botcheck') as HTMLInputElement).checked;
    const key = domains.find(d => d === data.service);
    const service = key ? translations.fr[key] : 'Demande générale';
    setStatus('sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          access_key: ACCESS_KEY,
          subject: `Nouveau message de ${data.name} : ${service}`,
          from_name: data.name,
          email: data.email || undefined,
          service,
          botcheck,
        }),
      });
      const result = await response.json();
      if (!result.success) throw new Error();
      setData(empty);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div>
      <section className="bg-primary text-white py-14">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-9 lg:px-12">
          <h1 className="text-5xl font-semibold md:text-7xl">{t('nav.contact')}</h1>
          <p className="mt-4 max-w-xl text-lg text-white/85">{t('contact.subtitle')}</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1320px] items-start gap-10 px-5 py-12 sm:px-9 lg:grid-cols-[360px_1fr] lg:px-12">
        <section>
          <h2 className="text-3xl font-semibold text-primary">{t('contact.info.title')}</h2>
          <div className="mt-6 grid gap-4">
            {contacts.map(({ href, label, Icon, color }) => (
              <a key={href} href={href} className="card-3d shine flex items-center gap-4 rounded-lg border border-border bg-card p-4">
                <span className={`grid size-11 shrink-0 place-items-center rounded-md text-white ${color}`}><Icon size={20} /></span>
                <span className="min-w-0 break-all font-semibold">{label}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-border border-t-8 border-t-secondary bg-card p-6 shadow-xl sm:p-9">
          <h2 className="text-3xl font-semibold">{t('contact.title')}</h2>
          <form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
            <label className="text-sm font-bold">{t('contact.form.name')} *
              <input name="name" autoComplete="name" required value={data.name} onChange={handleChange} className={field} />
            </label>
            <label className="text-sm font-bold">{t('contact.form.phone')} *
              <input name="phone" type="tel" autoComplete="tel" required value={data.phone} onChange={handleChange} className={field} />
            </label>
            <label className="text-sm font-bold">{t('contact.form.email')}
              <input name="email" type="email" autoComplete="email" value={data.email} onChange={handleChange} className={field} />
            </label>
            <label className="text-sm font-bold">{t('contact.form.service')}
              <select name="service" value={data.service} onChange={handleChange} className={field}>
                <option value="">{t('contact.form.choose')}</option>
                {domains.map(d => <option key={d} value={d}>{t(d)}</option>)}
              </select>
            </label>
            <label className="text-sm font-bold sm:col-span-2">{t('contact.form.message')} *
              <textarea name="message" rows={5} required maxLength={2000} value={data.message} onChange={handleChange} className={field} />
            </label>
            <button type="submit" disabled={status === 'sending'} className="shine btn-3d min-h-12 rounded-md bg-primary px-5 font-bold text-white disabled:opacity-60 sm:col-span-2">
              {status === 'sending' ? t('contact.form.sending') : t('contact.form.submit')}
            </button>
            <p role="status" className={`text-sm font-semibold sm:col-span-2 ${
              status === 'sent' ? 'rounded-md bg-green-100 p-4 text-green-800' :
              status === 'error' ? 'rounded-md bg-red-100 p-4 text-red-800' : ''
            }`}>
              {status === 'sent' && t('contact.form.success')}
              {status === 'error' && t('contact.form.error')}
            </p>
          </form>
        </section>
      </div>
    </div>
  );
}