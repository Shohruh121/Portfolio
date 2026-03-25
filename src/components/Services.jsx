import { motion } from 'framer-motion';
import { Smartphone, Globe, Palette, Zap, Shield, Headphones } from 'lucide-react';
import SectionHeading from './SectionHeading';

const services = [
  {
    icon: Smartphone,
    title: 'Mobil Ilovalar',
    desc: 'Android va iOS uchun yuqori sifatli, tezkor mobil ilovalar yarataman. React Native va Flutter texnologiyalari bilan.',
    features: ['Android & iOS', 'Cross-platform', 'UI/UX Dizayn', 'API Integratsiya'],
  },
  {
    icon: Globe,
    title: 'Veb-saytlar',
    desc: 'Zamonaviy, responsive va SEO-optimallashtirilgan veb-saytlar ishlab chiqaman. React, Next.js va boshqa texnologiyalar.',
    features: ['Responsive Dizayn', 'SEO Optimizatsiya', 'Tezkor Yuklash', 'Admin Panel'],
  },
  {
    icon: Palette,
    title: 'UI/UX Dizayn',
    desc: 'Foydalanuvchiga qulay, chiroyli va zamonaviy interfeys dizaynlari yarataman.',
    features: ['Figma Dizayn', 'Prototyping', 'User Research', 'Design System'],
  },
  {
    icon: Zap,
    title: 'Veb Ilovalar',
    desc: 'Murakkab biznes jarayonlarini avtomatlashtiruvchi veb ilovalar yarataman.',
    features: ['Dashboard', 'CRM Tizimlar', 'E-commerce', 'Real-time'],
  },
  {
    icon: Shield,
    title: 'Backend Development',
    desc: 'Xavfsiz va ishonchli backend tizimlar, API va ma\'lumotlar bazasi bilan ishlayman.',
    features: ['REST API', 'Database', 'Authentication', 'Cloud Deploy'],
  },
  {
    icon: Headphones,
    title: 'Texnik Yordam',
    desc: 'Loyiha yakunlangandan keyin ham texnik yordam va yangilanishlar bilan xizmatdaman.',
    features: ['24/7 Yordam', 'Bug Fixing', 'Yangilanish', 'Monitoring'],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32 flex justify-center">

      <div className="relative max-w-6xl w-full mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Xizmatlar"
          title="Nima qila olaman?"
          description="Sizning loyihangiz uchun to'liq yechim — g'oyadan tayyor mahsulotgacha"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="card-42 p-6 group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/[0.08] flex items-center justify-center mb-5 group-hover:bg-primary/[0.12] transition-colors">
                <service.icon className="w-5 h-5 text-primary" />
              </div>

              <h3 className="font-heading font-semibold text-base text-heading mb-2 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-text-light text-sm leading-relaxed mb-5">
                {service.desc}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="tag px-2.5 py-1 rounded-md text-[11px] font-medium"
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
