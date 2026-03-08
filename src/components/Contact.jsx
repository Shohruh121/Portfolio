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
    color: 'primary',
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'avis.dev@gmail.com',
    href: 'mailto:avis.dev@gmail.com',
    color: 'accent',
  },
  {
    icon: MessageCircle,
    title: 'Telegram',
    value: '@avis_dev',
    href: 'https://t.me/avis_dev',
    color: 'primary',
  },
  {
    icon: MapPin,
    title: 'Manzil',
    value: 'O\'zbekiston, KARSHI',
    href: null,
    color: 'accent',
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
    <section id="contact" className="relative py-24 lg:py-32 flex justify-center">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 glow-line" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[200px]" />
        <div className="absolute top-1/3 left-0 w-72 h-72 bg-accent/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Aloqa"
          title="Bog'laning"
          description="Loyihangiz haqida gaplashaylik — bepul maslahat olish uchun yozing!"
        />

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2 space-y-6">
            {contactInfo.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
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
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="glass-card rounded-2xl p-5 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-gray-text">Ish vaqti</p>
                <p className="text-white font-medium">Dush - Shan: 09:00 - 22:00</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 lg:p-8 space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-text mb-2">Ismingiz</label>
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    placeholder="Ismingizni kiriting"
                    className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white placeholder:text-gray-text/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-text mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    placeholder="email@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white placeholder:text-gray-text/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-text mb-2">Telefon raqami</label>
                <input
                  type="tel"
                  name="phone"
                  value={formState.phone}
                  onChange={handleChange}
                  placeholder="+998 XX XXX XX XX"
                  className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white placeholder:text-gray-text/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-text mb-2">Xabar</label>
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Loyihangiz haqida yozing..."
                  className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white placeholder:text-gray-text/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(108, 99, 255, 0.3)' }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer"
              >
                {submitted ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Yuborildi!
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Xabar yuborish
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({ item }) {
  return (
    <div className="glass-card rounded-2xl p-5 flex items-center gap-4 transition-all duration-300 hover:border-primary/30 group cursor-pointer">
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
          item.color === 'primary'
            ? 'bg-primary/10 group-hover:bg-primary/20'
            : 'bg-accent/10 group-hover:bg-accent/20'
        }`}
      >
        <item.icon
          className={`w-6 h-6 ${
            item.color === 'primary' ? 'text-primary' : 'text-accent'
          }`}
        />
      </div>
      <div>
        <p className="text-sm text-gray-text">{item.title}</p>
        <p className="text-white font-medium group-hover:text-primary-light transition-colors">
          {item.value}
        </p>
      </div>
    </div>
  );
}
