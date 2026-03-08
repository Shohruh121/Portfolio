import { motion } from 'framer-motion';
import { ExternalLink, Globe, Smartphone } from 'lucide-react';
import SectionHeading from './SectionHeading';

const projects = [
  {
    title: 'ASL Tosh Mebellari',
    description:
      'Tosh mebellar ishlab chiqaruvchi kompaniya uchun zamonaviy veb-sayt. Mahsulotlar katalogi, buyurtma tizimi va chiroyli interfeys bilan jihozlangan.',
    link: 'https://asl-tosh-mebellari.yhub.net/',
    type: 'web',
    tags: ['Veb-sayt', 'Katalog', 'Business', 'Responsive'],
    gradient: 'from-primary to-blue-500',
    image: null,
  },
  {
    title: 'AK Monkey',
    description:
      'Kreativ va interaktiv veb-sayt. Zamonaviy dizayn, animatsiyalar va foydalanuvchiga qulay interfeys bilan qurilgan.',
    link: 'https://akmonkey2.netlify.app/#',
    type: 'web',
    tags: ['Veb-sayt', 'Kreativ', 'Animatsiya', 'Modern'],
    gradient: 'from-accent to-emerald-500',
    image: null,
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24 lg:py-32 flex justify-center">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 glow-line" />
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-1/4 w-60 h-60 bg-accent/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Portfolio"
          title="Ishlarim"
          description="Ishlab chiqilgan loyihalar va yaratilgan yechimlar"
        />

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="group"
            >
              <div className="glass-card rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10">
                <div className={`relative h-56 sm:h-64 bg-gradient-to-br ${project.gradient} p-6 flex items-end`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-500" />
                  
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    <span className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white text-xs font-medium flex items-center gap-1.5">
                      {project.type === 'mobile' ? (
                        <Smartphone className="w-3.5 h-3.5" />
                      ) : (
                        <Globe className="w-3.5 h-3.5" />
                      )}
                      {project.type === 'mobile' ? 'Mobil Ilova' : 'Veb-sayt'}
                    </span>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-30 transition-opacity">
                    <div className="text-white/30">
                      {project.type === 'mobile' ? (
                        <Smartphone className="w-32 h-32" />
                      ) : (
                        <Globe className="w-32 h-32" />
                      )}
                    </div>
                  </div>

                  <div className="relative z-10">
                    <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white drop-shadow-lg">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 lg:p-8">
                  <p className="text-gray-text leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-lg bg-primary/5 text-primary/80 text-xs font-medium border border-primary/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
                  >
                    <span>Saytni ko'rish</span>
                    <ExternalLink className="w-4 h-4" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="glass-card rounded-2xl p-8 lg:p-12 max-w-3xl mx-auto">
            <h3 className="font-heading font-bold text-2xl text-white mb-4">
              Yangi loyiha boshlamoqchimisiz?
            </h3>
            <p className="text-gray-text mb-6">
              Sizning g'oyangizni professional darajada amalga oshiraman.
              Hoziroq bog'laning va bepul maslahat oling!
            </p>
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(108, 99, 255, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-2xl"
            >
              Loyihani muhokama qilish
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
