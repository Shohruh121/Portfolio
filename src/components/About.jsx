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
    <section id="about" className="relative py-24 lg:py-32 flex justify-center bg-bg-soft">

      <div className="relative max-w-6xl w-full mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Men haqimda"
          title="Kim man?"
          description="Mobil va veb ilovalar ishlab chiqish sohasida tajribali dasturchi"
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative w-full aspect-square max-w-sm mx-auto">
              <div className="absolute inset-6 rounded-2xl bg-primary/[0.06] blur-3xl" />
              <div className="relative w-full h-full rounded-2xl bg-white border border-border overflow-hidden flex items-center justify-center shadow-sm">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
                    <span className="text-4xl font-heading font-bold text-primary">A</span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-heading mb-1">AVIC</h3>
                  <p className="text-primary text-sm font-medium mb-5">Full-Stack Developer</p>
                  <div className="flex items-center justify-center gap-2">
                    <span className="px-3 py-1.5 rounded-lg bg-primary/[0.06] border border-primary/[0.1] text-xs text-primary font-medium">Mobile</span>
                    <span className="px-3 py-1.5 rounded-lg bg-accent/[0.06] border border-accent/[0.1] text-xs text-accent font-medium">Web</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-text text-base leading-[1.8] mb-6">
              Men professional <span className="text-heading font-medium">Full-Stack dasturchi</span>man. 
              Mobil ilovalar (Android/iOS) va zamonaviy veb-saytlar ishlab chiqishda 
              <span className="text-primary font-medium"> 3+ yillik</span> tajribaga egaman. 
              Har bir loyihada sifat, tezkorlik va foydalanuvchi tajribasiga alohida e'tibor beraman.
            </p>
            <p className="text-text text-base leading-[1.8] mb-10">
              Sizning biznesingiz uchun <span className="text-heading font-medium">mobil ilova</span> yoki 
              <span className="text-heading font-medium"> veb-sayt</span> kerakmi? Men sizga professional 
              darajada yordam beraman. Zamonaviy texnologiyalar va eng yaxshi amaliyotlar bilan 
              g'oyangizni haqiqatga aylantiraman.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="card-42 p-5 group cursor-default"
                >
                  <div className="w-9 h-9 rounded-lg bg-primary/[0.08] flex items-center justify-center mb-3 group-hover:bg-primary/[0.12] transition-colors">
                    <item.icon className="w-4.5 h-4.5 text-primary" />
                  </div>
                  <h4 className="font-heading font-semibold text-heading text-sm mb-1">{item.title}</h4>
                  <p className="text-xs text-text-light leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
