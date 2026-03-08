import { motion } from 'framer-motion';
import { Smartphone, Globe, Palette, Zap, Shield, Headphones } from 'lucide-react';
import SectionHeading from './SectionHeading';

const services = [
  {
    icon: Smartphone,
    title: 'Mobil Ilovalar',
    desc: 'Android va iOS uchun yuqori sifatli, tezkor mobil ilovalar yarataman. React Native va Flutter texnologiyalari bilan.',
    color: 'primary',
    features: ['Android & iOS', 'Cross-platform', 'UI/UX Dizayn', 'API Integratsiya'],
  },
  {
    icon: Globe,
    title: 'Veb-saytlar',
    desc: 'Zamonaviy, responsive va SEO-optimallashtirilgan veb-saytlar ishlab chiqaman. React, Next.js va boshqa texnologiyalar.',
    color: 'accent',
    features: ['Responsive Dizayn', 'SEO Optimizatsiya', 'Tezkor Yuklash', 'Admin Panel'],
  },
  {
    icon: Palette,
    title: 'UI/UX Dizayn',
    desc: 'Foydalanuvchiga qulay, chiroyli va zamonaviy interfeys dizaynlari yarataman.',
    color: 'primary',
    features: ['Figma Dizayn', 'Prototyping', 'User Research', 'Design System'],
  },
  {
    icon: Zap,
    title: 'Veb Ilovalar',
    desc: 'Murakkab biznes jarayonlarini avtomatlashtiruvchi veb ilovalar yarataman.',
    color: 'accent',
    features: ['Dashboard', 'CRM Tizimlar', 'E-commerce', 'Real-time'],
  },
  {
    icon: Shield,
    title: 'Backend Development',
    desc: 'Xavfsiz va ishonchli backend tizimlar, API va ma\'lumotlar bazasi bilan ishlayman.',
    color: 'primary',
    features: ['REST API', 'Database', 'Authentication', 'Cloud Deploy'],
  },
  {
    icon: Headphones,
    title: 'Texnik Yordam',
    desc: 'Loyiha yakunlangandan keyin ham texnik yordam va yangilanishlar bilan xizmatdaman.',
    color: 'accent',
    features: ['24/7 Yordam', 'Bug Fixing', 'Yangilanish', 'Monitoring'],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32 bg-dark-light/50 flex justify-center mt-10 lg:mt-16">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 glow-line" />
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Xizmatlar"
          title="Nima qila olaman?"
          description="Sizning loyihangiz uchun to'liq yechim — g'oyadan tayyor mahsulotgacha"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="glass-card rounded-2xl p-6 lg:p-8 card-shine transition-all duration-500 group"
            >
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 ${
                  service.color === 'primary'
                    ? 'bg-primary/10 group-hover:bg-primary/20 group-hover:shadow-lg group-hover:shadow-primary/20'
                    : 'bg-accent/10 group-hover:bg-accent/20 group-hover:shadow-lg group-hover:shadow-accent/20'
                }`}
              >
                <service.icon
                  className={`w-7 h-7 ${
                    service.color === 'primary' ? 'text-primary' : 'text-accent'
                  }`}
                />
              </div>

              <h3 className="font-heading font-bold text-xl text-white mb-3 group-hover:text-primary-light transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-text text-sm leading-relaxed mb-6">
                {service.desc}
              </p>

              <div className="flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className={`px-3 py-1 rounded-lg text-xs font-medium ${
                      service.color === 'primary'
                        ? 'bg-primary/5 text-primary/80 border border-primary/10'
                        : 'bg-accent/5 text-accent/80 border border-accent/10'
                    }`}
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
