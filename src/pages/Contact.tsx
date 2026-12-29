import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../lib/translations';

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;
const domains = ['cat.mobility', 'cat.training', 'cat.commerce', 'cat.btp', 'cat.business', 'cat.env', 'cat.events', 'contact.form.other'] as const;
const empty = { name: '', email: '', phone: '', service: '', message: '' };
const field = 'mt-2 w-full min-h-12 rounded-sm border border-border bg-background px-3.5 py-2.5 text-base focus:border-primary focus:ring-1 focus:ring-primary outline-none';

export default function Contact() {
  const { t } = useLanguage();
  const [data, setData] = useState(empty);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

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
          <h1 className="text-5xl font-medium md:text-7xl">{t('nav.contact')}</h1>
          <p className="mt-4 max-w-xl text-lg text-white/85">{t('contact.subtitle')}</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1320px] items-start gap-10 px-5 py-12 sm:px-9 lg:grid-cols-[320px_1fr] lg:gap-14 lg:px-12">
        <section className="border-t border-border pt-5">
          <h2 className="text-3xl font-medium">{t('contact.info.title')}</h2>
          <div className="mt-5 flex flex-col items-start gap-3">
            <a href="tel:+242069206124" className="hover:underline">+242 06 920 61 24</a>
            <a href="tel:+242053982931" className="hover:underline">+242 05 398 29 31</a>
            <a href="mailto:alefbusinessservices@gmail.com" className="break-all hover:underline">alefbusinessservices@gmail.com</a>
            <a href="https://wa.me/242069206124" target="_blank" rel="noopener noreferrer" className="font-bold underline">{t('contact.info.whatsapp')}</a>
          </div>
        </section>

        <section className="border border-border bg-muted p-6 sm:p-9">
          <h2 className="text-3xl font-medium">{t('contact.title')}</h2>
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
            <button type="submit" disabled={status === 'sending'} className="min-h-12 rounded-sm bg-primary px-5 font-bold text-white disabled:opacity-60 sm:col-span-2">
              {status === 'sending' ? t('contact.form.sending') : t('contact.form.submit')}
            </button>
            <p role="status" className="text-sm font-medium sm:col-span-2">
              {status === 'sent' && t('contact.form.success')}
              {status === 'error' && t('contact.form.error')}
            </p>
          </form>
        </section>
      </div>
    </div>
  );
}