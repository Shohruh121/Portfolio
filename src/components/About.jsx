import { motion } from 'framer-motion';
import { Code2, Palette, Rocket, Users } from 'lucide-react';
import SectionHeading from './SectionHeading';

const highlights = [
  {
    icon: Code2,
    title: 'Clean Code',
    desc: 'Yuqori sifatli, o\'qilishi oson va qayta ishlatilishi mumkin bo\'lgan kod yozaman.',
  },
  {
    icon: Palette,
    title: 'Zamonaviy Dizayn',
    desc: 'UI/UX eng yaxshi amaliyotlariga asoslangan chiroyli interfeys yarataman.',
  },
  {
    icon: Rocket,
    title: 'Tez Ishlash',
    desc: 'Optimallashtirilgan, tezkor va samarali ilovalar ishlab chiqaman.',
  },
  {
    icon: Users,
    title: 'Hamkorlik',
    desc: 'Mijozlar bilan yaqin hamkorlikda ishlash orqali eng yaxshi natijaga erishaman.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32 flex justify-center">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 glow-line" />
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Men haqimda"
          title="Kim man?"
          description="Mobil va veb ilovalar ishlab chiqish sohasida tajribali dasturchi"
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative">
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-4 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 blur-2xl" />
                <div className="relative w-full h-full rounded-3xl bg-dark-card border border-dark-border overflow-hidden flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 animate-pulse-glow">
                      <span className="text-5xl font-heading font-bold text-white">A</span>
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-white mb-2">AVIS</h3>
                    <p className="text-primary font-medium">Full-Stack Developer</p>
                    <div className="mt-6 flex items-center justify-center gap-4">
                      <div className="px-4 py-2 rounded-xl bg-primary/10 border border-primary/20">
                        <span className="text-sm text-primary font-medium">Mobile</span>
                      </div>
                      <div className="px-4 py-2 rounded-xl bg-accent/10 border border-accent/20">
                        <span className="text-sm text-accent font-medium">Web</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-gray-text text-lg leading-relaxed mb-8">
              Men professional <span className="text-white font-medium">Full-Stack dasturchi</span>man. 
              Mobil ilovalar (Android/iOS) va zamonaviy veb-saytlar ishlab chiqishda 
              <span className="text-accent font-medium"> 3+ yillik</span> tajribaga egaman. 
              Har bir loyihada sifat, tezkorlik va foydalanuvchi tajribasiga alohida e'tibor beraman.
            </p>
            <p className="text-gray-text text-lg leading-relaxed mb-10">
              Sizning biznesingiz uchun <span className="text-white font-medium">mobil ilova</span> yoki 
              <span className="text-white font-medium"> veb-sayt</span> kerakmi? Men sizga professional 
              darajada yordam beraman. Zamonaviy texnologiyalar va eng yaxshi amaliyotlar bilan 
              g'oyangizni haqiqatga aylantiraman.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="glass-card rounded-2xl p-5 card-shine transition-all duration-500 group cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h4 className="font-heading font-semibold text-white mb-1">{item.title}</h4>
                  <p className="text-sm text-gray-text leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
