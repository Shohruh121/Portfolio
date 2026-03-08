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
    color: 'primary',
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
    color: 'accent',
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
    color: 'primary',
  },
];

const techLogos = [
  'React', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS',
  'Node.js', 'Python', 'Flutter', 'React Native', 'Firebase',
  'MongoDB', 'PostgreSQL', 'Docker', 'Git', 'Figma', 'Vite',
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 lg:py-32 bg-dark-light/50 flex justify-center">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 glow-line" />
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[200px]" />
      </div>

      <div className="relative max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Texnologiyalar"
          title="Ko'nikmalarim"
          description="Ishlatadigan texnologiyalar va vositalar"
        />

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, ci) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: ci * 0.15 }}
              className="glass-card rounded-2xl p-6 lg:p-8"
            >
              <h3 className={`font-heading font-bold text-xl mb-6 ${
                category.color === 'primary' ? 'text-primary' : 'text-accent'
              }`}>
                {category.title}
              </h3>

              <div className="space-y-5">
                {category.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-white">{skill.name}</span>
                      <span className="text-xs text-gray-text">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-dark-border rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1.2,
                          delay: ci * 0.15 + si * 0.1,
                          ease: 'easeOut',
                        }}
                        className={`h-full rounded-full ${
                          category.color === 'primary'
                            ? 'bg-gradient-to-r from-primary to-primary-light'
                            : 'bg-gradient-to-r from-accent to-accent-light'
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-2xl p-8 lg:p-12"
        >
          <h3 className="font-heading font-bold text-xl text-white text-center mb-8">
            Ishlatadigan texnologiyalar
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {techLogos.map((tech, i) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
                whileHover={{ scale: 1.1, y: -4 }}
                className="px-5 py-2.5 rounded-xl bg-dark-card border border-dark-border text-sm font-medium text-gray-text hover:text-white hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 cursor-default"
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
