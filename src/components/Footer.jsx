import { Heart, ArrowUp } from 'lucide-react';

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
    <footer className="relative border-t border-border mt-20 bg-bg-soft">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:text-center lg:justify-items-center">
          <div className="sm:col-span-2 lg:col-span-2 lg:text-left lg:justify-self-start">
            <a href="#home" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-white font-heading font-bold text-sm">A</span>
              </div>
              <span className="font-heading font-bold text-lg text-heading">
                AVIC<span className="text-primary">.</span><span className="text-text-light text-sm font-medium">dev</span>
              </span>
            </a>
            <p className="text-text-light text-sm max-w-sm leading-relaxed">
              Zamonaviy texnologiyalar bilan yuqori sifatli mobil ilovalar va
              veb-saytlar ishlab chiqaman. Sizning g'oyangizni haqiqatga aylantiraman.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-heading text-sm mb-4">Sahifalar</h4>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-text-light hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-heading text-sm mb-4">Xizmatlar</h4>
            <ul className="space-y-2.5">
              {['Mobil Ilovalar', 'Veb-saytlar', 'UI/UX Dizayn', 'Backend', 'Texnik Yordam'].map(
                (service) => (
                  <li key={service}>
                    <span className="text-text-light text-sm">{service}</span>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-xs flex items-center gap-1">
            {new Date().getFullYear()} AVIC.dev — Barcha huquqlar himoyalangan.{' '}
            <Heart className="w-3 h-3 text-primary inline" /> bilan yaratilgan
          </p>

          <button
            onClick={scrollToTop}
            className="w-8 h-8 rounded-lg bg-white border border-border flex items-center justify-center text-text-light hover:text-primary hover:border-primary/20 transition-all cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
