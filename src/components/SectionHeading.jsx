import { motion } from 'framer-motion';

export default function SectionHeading({ subtitle, title, description }) {
  return (
    <div className="text-center mb-14 lg:mb-18">
      <motion.span
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="inline-block px-3.5 py-1 rounded-full badge text-xs font-medium mb-5"
      >
        {subtitle}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="font-heading font-bold text-3xl sm:text-4xl lg:text-[42px] text-heading leading-tight"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mt-4 text-text-light text-base max-w-lg mx-auto leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
