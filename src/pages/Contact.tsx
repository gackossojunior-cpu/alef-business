import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { TranslationKey } from '../lib/translations';

const WEB3FORMS_ACCESS_KEY = '1092d799-cf84-498e-add8-996671dabb1f'

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(false);
    setIsSubmitting(true);

    try {
      const reponse = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Nouveau message ABS — ${formData.service || 'Demande générale'}`,
          from_name: formData.name,
          name: formData.name,
          email: formData.phone,
          phone: formData.phone,
          service: formData.service,
          message: formData.message,
        }),
      });

      const result = await reponse.json();

      if (result.success) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setFormData({ name: '', email: '', phone: '', service: '', message: '' });
        }, 4000)
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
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
            {t('nav.contact' as TranslationKey)}
          </motion.h1>
          <div className="w-20 h-1.5 bg-secondary mx-auto rounded-full mb-6"></div>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">
            {t('contact.subtitle' as TranslationKey)}
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden">
            
            {/* Contact Info (Left Sidebar) */}
            <div className="lg:col-span-2 bg-primary p-10 text-white flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
              
              <h2 className="text-2xl font-heading font-bold mb-8 relative z-10">{t('contact.info.title' as TranslationKey)}</h2>
              
              <div className="space-y-8 relative z-10 flex-grow">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white/70 uppercase text-xs tracking-wider mb-1">{t('contact.info.phone' as TranslationKey)}</h3>
                    <p className="font-medium">069206124</p>
                    <p className="font-medium">053982931</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white/70 uppercase text-xs tracking-wider mb-1">{t('contact.info.email' as TranslationKey)}</h3>
                    <a href="mailto:alefbusinessservices@gmail.com" className="font-medium break-all hover:text-secondary transition-colors">
                      alefbusinessservices@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#25D366]/20 rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-[#25D366]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" /></svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white/70 uppercase text-xs tracking-wider mb-1">WhatsApp</h3>
                    <a href="https://wa.me/242069206124" target="_blank" rel="noopener noreferrer" className="font-medium hover:text-[#25D366] transition-colors">
                      {t('contact.info.whatsapp' as TranslationKey)}
                    </a>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="mt-12 flex gap-4 text-white/30">
                <a href="#" className="hover:text-secondary transition-colors">Facebook</a>
                <a href="#" className="hover:text-secondary transition-colors">TikTok</a>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3 p-10">
              <h2 className="text-2xl font-heading font-bold text-slate-800 mb-8">{t('contact.title' as TranslationKey)}</h2>
              
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 border border-green-200 text-green-700 p-6 rounded-xl flex items-center gap-4"
                >
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <p className="font-medium">{t('contact.form.success' as TranslationKey)}</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {error && (
                      <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm font-medium">
                        Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous contacter directement par WhatsApp.
                      </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-slate-700">{t('contact.form.name' as TranslationKey)} *</label>
                      <input 
                        type="text" 
                        id="name" 
                        name="name" 
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                        placeholder="Jean Dupont"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium text-slate-700">{t('contact.form.phone' as TranslationKey)} *</label>
                      <input 
                        type="tel" 
                        id="phone" 
                        name="phone" 
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                        placeholder="+242..."
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-slate-700">{t('contact.form.email' as TranslationKey)}</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                      placeholder="jean@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="service" className="text-sm font-medium text-slate-700">{t('contact.form.service' as TranslationKey)}</label>
                    <select 
                      id="service" 
                      name="service" 
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all bg-white"
                    >
                      <option value="">Sélectionnez un domaine d'intérêt...</option>
                      <option value="mobility">{t('cat.mobility' as TranslationKey)}</option>
                      <option value="training">{t('cat.training' as TranslationKey)}</option>
                      <option value="commerce">{t('cat.commerce' as TranslationKey)}</option>
                      <option value="btp">{t('cat.btp' as TranslationKey)}</option>
                      <option value="business">{t('cat.business' as TranslationKey)}</option>
                      <option value="env">{t('cat.env' as TranslationKey)}</option>
                      <option value="events">{t('cat.events' as TranslationKey)}</option>
                      <option value="other">Autre demande</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-slate-700">{t('contact.form.message' as TranslationKey)} *</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-y"
                      placeholder="Décrivez votre besoin..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-primary text-white font-bold py-4 rounded-lg hover:bg-[#061A3F] transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 transform duration-300"
                  >
                    {isSubmitting ? 'Envoi en cours...' : t('contact.form.submit' as TranslationKey)}
                  </button>
                </form>
              )}
            </div>
            
          </div>
        </div>
      </section>
    </div>
  );
}
