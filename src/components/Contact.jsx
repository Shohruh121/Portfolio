import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, Mail, MapPin, MessageCircle, Clock, CheckCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';

const contactInfo = [
  {
    icon: Phone,
    title: 'Telefon',
    value: '+998 997370396',
    href: 'tel:+998XXXXXXXXX',
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'avis.dev@gmail.com',
    href: 'mailto:avis.dev@gmail.com',
  },
  {
    icon: MessageCircle,
    title: 'Telegram',
    value: '@avis_dev',
    href: 'https://t.me/avis_dev',
  },
  {
    icon: MapPin,
    title: 'Manzil',
    value: 'O\'zbekiston, KARSHI',
    href: null,
  },
];

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormState({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 flex justify-center bg-bg-soft">

      <div className="relative max-w-6xl w-full mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Aloqa"
          title="Bog'laning"
          description="Loyihangiz haqida gaplashaylik — bepul maslahat olish uchun yozing!"
        />

        <div className="grid lg:grid-cols-5 gap-6 lg:gap-10">
          <div className="lg:col-span-2 space-y-3">
            {contactInfo.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="block">
                    <ContactCard item={item} />
                  </a>
                ) : (
                  <ContactCard item={item} />
                )}
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.35 }}
              className="card-42 p-4 flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-lg bg-primary/[0.08] flex items-center justify-center shrink-0">
                <Clock className="w-4.5 h-4.5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-text-muted">Ish vaqti</p>
                <p className="text-heading text-sm font-medium">Dush - Shan: 09:00 - 22:00</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="card-42 p-6 lg:p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-text-light mb-2">Ismingiz</label>
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    placeholder="Ismingizni kiriting"
                    className="w-full px-4 py-3 rounded-lg bg-bg-soft border border-border text-heading text-sm placeholder:text-text-muted focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/10 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-text-light mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    placeholder="email@example.com"
                    className="w-full px-4 py-3 rounded-lg bg-bg-soft border border-border text-heading text-sm placeholder:text-text-muted focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/10 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-text-light mb-2">Telefon raqami</label>
                <input
                  type="tel"
                  name="phone"
                  value={formState.phone}
                  onChange={handleChange}
                  placeholder="+998 XX XXX XX XX"
                  className="w-full px-4 py-3 rounded-lg bg-bg-soft border border-border text-heading text-sm placeholder:text-text-muted focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/10 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-text-light mb-2">Xabar</label>
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Loyihangiz haqida yozing..."
                  className="w-full px-4 py-3 rounded-lg bg-bg-soft border border-border text-heading text-sm placeholder:text-text-muted focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/10 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 btn-primary text-white text-sm font-semibold rounded-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                {submitted ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Yuborildi!
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Xabar yuborish
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({ item }) {
  return (
    <div className="card-42 p-4 flex items-center gap-3 group cursor-pointer">
      <div className="w-9 h-9 rounded-lg bg-primary/[0.08] flex items-center justify-center shrink-0 group-hover:bg-primary/[0.12] transition-colors">
        <item.icon className="w-4.5 h-4.5 text-primary" />
      </div>
      <div>
        <p className="text-xs text-text-muted">{item.title}</p>
        <p className="text-heading text-sm font-medium group-hover:text-primary transition-colors">
          {item.value}
        </p>
      </div>
    </div>
  );
}
