import { motion } from 'framer-motion';
import { ArrowDown, ChevronRight } from 'lucide-react';
import ParticleField from './ParticleField';

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient">
      <ParticleField />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full badge mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-medium">
              Yangi loyihalarga tayyor
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight"
          >
            <span className="text-heading">Mobil va Veb</span>
            <br />
            <span className="gradient-text">Ilovalar Yarataman</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-text-light max-w-xl leading-relaxed"
          >
            Zamonaviy texnologiyalar bilan yuqori sifatli mobil ilovalar va
            veb-saytlar ishlab chiqaman. Sizning g'oyangizni haqiqatga aylantiraman.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center gap-3"
          >
            <button
              onClick={() => scrollTo('portfolio')}
              className="group px-7 py-3.5 btn-primary text-white font-semibold rounded-xl flex items-center gap-2 cursor-pointer text-sm"
            >
              Ishlarimni ko'ring
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              onClick={() => scrollTo('contact')}
              className="px-7 py-3.5 btn-outline font-semibold rounded-xl transition-all duration-300 cursor-pointer text-sm"
            >
              Bog'lanish
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-20 flex items-center gap-12 sm:gap-16"
          >
            {[
              { label: 'Mobil Ilovalar', value: '10+' },
              { label: 'Veb Saytlar', value: '20+' },
              { label: 'Tajriba', value: '3+ yil' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="flex flex-col items-center gap-1"
              >
                <span className="text-2xl sm:text-3xl font-heading font-bold text-heading">
                  {stat.value}
                </span>
                <span className="text-xs text-text-light">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="cursor-pointer p-2 rounded-full hover:bg-bg-muted transition-colors"
          onClick={() => scrollTo('about')}
        >
          <ArrowDown className="w-5 h-5 text-text-light" />
        </motion.div>
      </motion.div>
    </section>
  );
}
