import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

const skillCategories = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React / Next.js', level: 95 },
      { name: 'JavaScript / TypeScript', level: 92 },
      { name: 'HTML / CSS / Tailwind', level: 98 },
      { name: 'Vue.js / Nuxt.js', level: 80 },
      { name: 'Framer Motion', level: 88 },
    ],
  },
  {
    title: 'Mobile',
    skills: [
      { name: 'React Native', level: 90 },
      { name: 'Flutter / Dart', level: 85 },
      { name: 'Android (Kotlin)', level: 82 },
      { name: 'iOS (Swift)', level: 75 },
      { name: 'Expo', level: 88 },
    ],
  },
  {
    title: 'Backend & Tools',
    skills: [
      { name: 'Node.js / Express', level: 90 },
      { name: 'Python / Django', level: 78 },
      { name: 'MongoDB / PostgreSQL', level: 85 },
      { name: 'Firebase / Supabase', level: 88 },
      { name: 'Git / Docker', level: 85 },
    ],
  },
];

const techLogos = [
  'React', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS',
  'Node.js', 'Python', 'Flutter', 'React Native', 'Firebase',
  'MongoDB', 'PostgreSQL', 'Docker', 'Git', 'Figma', 'Vite',
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 lg:py-32 flex justify-center">

      <div className="relative max-w-6xl w-full mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Texnologiyalar"
          title="Ko'nikmalarim"
          description="Ishlatadigan texnologiyalar va vositalar"
        />

        <div className="grid lg:grid-cols-3 gap-4 mb-12">
          {skillCategories.map((category, ci) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: ci * 0.1 }}
              className="card-42 p-6"
            >
              <h3 className="font-heading font-semibold text-base text-primary mb-5">
                {category.title}
              </h3>

              <div className="space-y-4">
                {category.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium text-heading">{skill.name}</span>
                      <span className="text-[11px] text-text-muted">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1,
                          delay: ci * 0.1 + si * 0.08,
                          ease: 'easeOut',
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-primary to-primary-light"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="card-42 p-6 lg:p-8"
        >
          <h3 className="font-heading font-semibold text-base text-heading text-center mb-6">
            Ishlatadigan texnologiyalar
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            {techLogos.map((tech, i) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.2, delay: i * 0.02 }}
                className="px-4 py-2 rounded-lg bg-bg-muted border border-border text-sm font-medium text-text-light hover:text-primary hover:border-primary/20 hover:bg-primary/[0.04] transition-all duration-200 cursor-default"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
