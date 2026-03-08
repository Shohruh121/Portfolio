import { motion } from 'framer-motion';
import { Code2, Heart, ArrowUp } from 'lucide-react';

const footerLinks = [
  { name: 'Bosh sahifa', href: '#home' },
  { name: 'Men haqimda', href: '#about' },
  { name: 'Xizmatlar', href: '#services' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Aloqa', href: '#contact' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-dark-light/80 border-t border-dark-border pt-14 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 pl-6 lg:pl-0">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-2 pl-6 lg:pl-14">
            <a href="#home" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading font-bold text-xl">
                <span className="text-white">AVIS</span>
                <span className="text-primary">.</span>
                <span className="text-accent text-sm font-medium">dev</span>
              </span>
            </a>
            <p className="text-gray-text max-w-md leading-relaxed mb-4">
              Zamonaviy texnologiyalar bilan yuqori sifatli mobil ilovalar va
              veb-saytlar ishlab chiqaman. Sizning g'oyangizni haqiqatga aylantiraman.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Sahifalar</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-gray-text hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Xizmatlar</h4>
            <ul className="space-y-3">
              {['Mobil Ilovalar', 'Veb-saytlar', 'UI/UX Dizayn', 'Backend', 'Texnik Yordam'].map(
                (service) => (
                  <li key={service}>
                    <span className="text-gray-text text-sm">{service}</span>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-dark-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-text text-sm flex items-center gap-1">
            {new Date().getFullYear()} AVIS.dev — Barcha huquqlar himoyalangan. Bilan yaratilgan{' '}
            <Heart className="w-4 h-4 text-red-500 inline" />
          </p>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary hover:bg-primary/20 transition-all cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
