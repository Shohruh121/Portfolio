import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';

const projects = [
  {
    title: 'ASL Tosh Mebellari',
    description:
      'Tosh mebellar ishlab chiqaruvchi kompaniya uchun zamonaviy veb-sayt. Mahsulotlar katalogi, buyurtma tizimi va chiroyli interfeys bilan jihozlangan.',
    link: 'https://asltoshmebellari.vercel.app',
    tags: ['Veb-sayt', 'Katalog', 'Business', 'Responsive'],
    icon: '🏗️',
  },
  {
    title: 'AK Monkey',
    description:
      'Kreativ va interaktiv veb-sayt. Zamonaviy dizayn, animatsiyalar va foydalanuvchiga qulay interfeys bilan qurilgan.',
    link: 'https://akmonkey2.netlify.app/#',
    tags: ['Veb-sayt', 'Kreativ', 'Animatsiya', 'Modern'],
    icon: '🐵',
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24 lg:py-32 flex justify-center bg-bg-soft">

      <div className="relative max-w-6xl w-full mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Portfolio"
          title="Ishlarim"
          description="Ishlab chiqilgan loyihalar va yaratilgan yechimlar"
        />

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group"
            >
              <div className="card-42 overflow-hidden">
                <div className="relative h-48 sm:h-56 bg-gradient-to-br from-primary/[0.06] to-accent/[0.04] flex items-center justify-center">
                  <span className="text-6xl">{project.icon}</span>
                  <div className="absolute top-4 right-4">
                    <span className="tag px-2.5 py-1 rounded-md text-[11px] font-medium">
                      Veb-sayt
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-heading font-semibold text-lg text-heading mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-text-light text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="tag px-2.5 py-1 rounded-md text-[11px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 btn-primary text-white text-sm font-medium rounded-lg"
                  >
                    Ko'rish
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-14 text-center"
        >
          <div className="card-42 p-8 lg:p-10 max-w-2xl mx-auto">
            <h3 className="font-heading font-semibold text-xl text-heading mb-3">
              Yangi loyiha boshlamoqchimisiz?
            </h3>
            <p className="text-text-light text-sm mb-6 max-w-md mx-auto">
              Sizning g'oyangizni professional darajada amalga oshiraman.
              Hoziroq bog'laning va bepul maslahat oling!
            </p>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 btn-primary text-white text-sm font-semibold rounded-xl"
            >
              Loyihani muhokama qilish
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
