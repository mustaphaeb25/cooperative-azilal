import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, Phone, MapPin, Send, Leaf, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';

const categoryLinks = [
  {
    title: 'Food & Pantry',
    icon: <Leaf className="h-4 w-4" />,
    links: [
      { name: 'Oils & Vinegars' },
      { name: 'Honey & Sweeteners' },
      { name: 'Spices & Herbs' },
      { name: 'Dried Fruits & Nuts' },
    ],
  },
  {
    title: 'Beauty & Personal Care',
    icon: <Sparkles className="h-4 w-4" />,
    links: [
      { name: 'Facial Oils & Serums' },
      { name: 'Hair Care' },
      { name: 'Rose Water' },
      { name: 'Essential Oils' },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <footer className="bg-olive-950 text-cream-400">
      {/* Newsletter Bar */}
      <div className="border-b border-olive-800/50">
        <div className="container-wide py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-bold text-white mb-2">
                Stay Connected with Azilal
              </h3>
              <p className="text-cream-400 max-w-md">
                Subscribe to our newsletter for new products, recipes, and stories from the Atlas Mountains.
              </p>
            </div>
            <form onSubmit={handleNewsletterSubmit} className="flex w-full lg:w-auto gap-2">
              <div className="relative flex-1 lg:w-72">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-cream-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-3 bg-olive-900/50 border border-olive-700 rounded-xl text-white placeholder-cream-500 focus:ring-2 focus:ring-gold-400 focus:border-transparent outline-none transition-all"
                  required
                />
              </div>
              <Button
                type="submit"
                className="bg-gold-400 hover:bg-gold-500 text-olive-950 font-semibold px-6"
              >
                <Send className="h-4 w-4 mr-2" />
                {submitted ? '✓ Done' : 'Subscribe'}
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-wide py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="/src/assets/images/logo.png" 
                alt="Azilal Cooperative" 
                className="w-12 h-12 rounded-xl object-cover shadow-md"
              />
              <div>
                <span className="text-xl font-bold text-white leading-tight block">Azilal</span>
                <span className="text-[10px] font-medium text-gold-400 uppercase tracking-wider -mt-1 block">Cooperative</span>
              </div>
            </div>
            <p className="text-cream-400 mb-6 leading-relaxed">
              Your trusted source for authentic local products from Azilal, Morocco.
              Supporting local artisans and farmers since 2020. Every purchase makes a difference.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-olive-800 hover:bg-gold-400 rounded-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4 text-cream-300 group-hover:text-olive-900" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-olive-800 hover:bg-gold-400 rounded-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4 text-cream-300" />
              </a>
            </div>
          </div>

          {/* Food & Pantry */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2 mb-5">
              <Leaf className="h-4 w-4 text-gold-400" />
              <h3 className="text-white font-bold uppercase tracking-wide text-sm">
                Food & Pantry
              </h3>
            </div>
            <ul className="space-y-2.5">
              {categoryLinks[0].links.map((link) => (
                <li key={link.name}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(link.name)}`}
                    className="text-cream-400 hover:text-gold-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Beauty & Personal Care */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2 mb-5">
              <Sparkles className="h-4 w-4 text-gold-400" />
              <h3 className="text-white font-bold uppercase tracking-wide text-sm">
                Beauty & Care
              </h3>
            </div>
            <ul className="space-y-2.5">
              {categoryLinks[1].links.map((link) => (
                <li key={link.name}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(link.name)}`}
                    className="text-cream-400 hover:text-gold-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold uppercase tracking-wide text-sm mb-5">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gold-400 mt-0.5 shrink-0" />
                <span>Azilal, Beni Mellal-Khénifra, Morocco</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-gold-400 shrink-0" />
                <a href="tel:+212612345678" className="hover:text-gold-400 transition-colors">
                  +212 612 345 678
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-gold-400 shrink-0" />
                <a href="mailto:contact@cooperative-azilal.com" className="hover:text-gold-400 transition-colors">
                  contact@azilal.ma
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-olive-800/50">
        <div className="container-wide py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-cream-500">
            <p>&copy; {new Date().getFullYear()} Cooperative Azilal. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link to="/about" className="hover:text-gold-400 transition-colors">
                About Us
              </Link>
              <Link to="/shop" className="hover:text-gold-400 transition-colors">
                Shop
              </Link>
              <span className="text-olive-700">Made with ❤️ in Azilal</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
