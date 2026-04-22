import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Menu, X, Search, ShoppingCart, User, LogOut, Package,
  Facebook, Instagram, Phone, Mail, ChevronDown, Leaf, Sparkles
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { categoriesService } from '@/services/categories.service';
import Button from '@/components/ui/Button';

// Category groups for mega menu
const categoryGroups = [
  {
    title: 'Food & Pantry',
    icon: <Leaf className="h-4 w-4" />,
    categories: [
      { name: 'Oils & Vinegars', emoji: '🫒' },
      { name: 'Honey & Sweeteners', emoji: '🍯' },
      { name: 'Spices & Herbs', emoji: '🌿' },
      { name: 'Dried Fruits & Nuts', emoji: '🥜' },
    ],
  },
  {
    title: 'Beauty & Personal Care',
    icon: <Sparkles className="h-4 w-4" />,
    categories: [
      { name: 'Facial Oils & Serums', emoji: '💧' },
      { name: 'Hair Care', emoji: '💆' },
      { name: 'Rose Water', emoji: '🌹' },
      { name: 'Essential Oils', emoji: '🌸' },
    ],
  },
];

export function Navbar() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { isAuthenticated, user, logout } = useAuthStore();
  const { getTotalItems } = useCartStore();
  const { isMobileMenuOpen, setMobileMenuOpen, setSearchOpen } = useUIStore();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dbCategories, setDbCategories] = useState<string[]>([]);

  const cartItemCount = getTotalItems();

  // Fetch categories from API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await categoriesService.getCategories();
        if (res.success && res.data) {
          setDbCategories(res.data.map((c: any) => c.name).filter(Boolean));
        }
      } catch (err) {
        console.error('Failed to fetch categories:', err);
      }
    };
    fetchCategories();
  }, []);

  // Build category groups with database categories
  const buildCategoryGroups = () => {
    const hardcodedNames = categoryGroups.flatMap(g => g.categories.map(c => c.name));
    const newCategories = dbCategories.filter(name => !hardcodedNames.includes(name));

    return categoryGroups.map(group => ({
      ...group,
      categories: [
        ...group.categories,
        ...newCategories.map(name => ({ name, emoji: '📦' })),
      ],
    }));
  };

  const displayCategoryGroups = buildCategoryGroups();

  // Detect scroll for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsUserMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50">
      {/* ===== Top Bar ===== */}
      <div className="bg-olive-900 text-cream-100 text-sm hidden md:block">
        <div className="container-wide">
          <div className="flex items-center justify-between h-9">
            <div className="flex items-center gap-6">
              <a href="tel:+212612345678" className="flex items-center gap-1.5 hover:text-gold-400 transition-colors">
                <Phone className="h-3.5 w-3.5" />
                <span>+212 612 345 678</span>
              </a>
              <a href="mailto:contact@cooperative-azilal.com" className="flex items-center gap-1.5 hover:text-gold-400 transition-colors">
                <Mail className="h-3.5 w-3.5" />
                <span>contact@cooperative-azilal.com</span>
              </a>
            </div>
            <div className="flex items-center gap-1 text-xs">
              <span className="text-cream-300">Free shipping on orders over 200 MAD</span>
              <span className="mx-2 text-cream-600">|</span>
              <div className="flex items-center gap-3">
                <a href="#" className="hover:text-gold-400 transition-colors" aria-label="Facebook">
                  <Facebook className="h-3.5 w-3.5" />
                </a>
                <a href="#" className="hover:text-gold-400 transition-colors" aria-label="Instagram">
                  <Instagram className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Main Navbar ===== */}
      <nav
        className={`bg-white/95 backdrop-blur-md border-b border-cream-200 transition-all duration-300 ${
          scrolled ? 'shadow-soft' : ''
        }`}
      >
        <div className="container-wide">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <img 
                src="/src/assets/images/logo.png" 
                alt="Azilal Cooperative" 
                className="w-11 h-11 rounded-xl object-cover shadow-sm group-hover:shadow-md transition-all"
              />
              <div>
                <span className="text-xl font-bold text-olive-900 leading-tight block">Azilal</span>
                <span className="text-[10px] font-medium text-terracotta-500 uppercase tracking-wider -mt-1 block">Cooperative</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              <Link
                to="/"
                className="px-4 py-2 text-olive-700 hover:text-olive-900 font-medium rounded-lg hover:bg-olive-50 transition-all"
              >
                Home
              </Link>

              {/* Shop with Mega Menu */}
              <div
                className="relative"
                onMouseEnter={() => setIsMegaMenuOpen(true)}
                onMouseLeave={() => setIsMegaMenuOpen(false)}
              >
                <button
                  className="flex items-center gap-1 px-4 py-2 text-olive-700 hover:text-olive-900 font-medium rounded-lg hover:bg-olive-50 transition-all"
                >
                  Shop
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Mega Menu */}
                {isMegaMenuOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 animate-fade-in-down">
                    <div className="bg-white rounded-2xl shadow-strong border border-cream-200 p-6 w-[700px]">
                      <div className="grid grid-cols-2 gap-8">
                        {displayCategoryGroups.map((group) => (
                          <div key={group.title}>
                            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-cream-200">
                              <span className="text-olive-600">{group.icon}</span>
                              <h3 className="font-bold text-olive-900 text-sm uppercase tracking-wide">
                                {group.title}
                              </h3>
                            </div>
                            <div className="space-y-1">
                              {group.categories.map((cat) => (
                                <Link
                                  key={cat.name}
                                  to={`/shop?category=${encodeURIComponent(cat.name)}`}
                                  onClick={() => setIsMegaMenuOpen(false)}
                                  className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-cream-100 transition-colors group"
                                >
                                  <span className="text-xl">{cat.emoji}</span>
                                  <span className="text-olive-700 group-hover:text-olive-900 font-medium transition-colors">
                                    {cat.name}
                                  </span>
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 pt-4 border-t border-cream-200">
                        <Link
                          to="/shop"
                          className="flex items-center gap-2 text-terracotta-500 hover:text-terracotta-600 font-semibold transition-colors"
                          onClick={() => setIsMegaMenuOpen(false)}
                        >
                          View All Products
                          <span className="text-lg">→</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Link
                to="/about"
                className="px-4 py-2 text-olive-700 hover:text-olive-900 font-medium rounded-lg hover:bg-olive-50 transition-all"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="px-4 py-2 text-olive-700 hover:text-olive-900 font-medium rounded-lg hover:bg-olive-50 transition-all"
              >
                Contact
              </Link>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2.5 text-olive-600 hover:text-olive-900 hover:bg-olive-50 rounded-xl transition-all"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </button>

              {/* Cart */}
              <Link
                to="/cart"
                className="relative p-2.5 text-olive-600 hover:text-olive-900 hover:bg-olive-50 rounded-xl transition-all"
                aria-label="Cart"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[20px] h-5 px-1 bg-terracotta-500 text-white text-[11px] font-bold rounded-full flex items-center justify-center shadow-sm animate-scale-in">
                    {cartItemCount}
                  </span>
                )}
              </Link>

              {/* User Menu */}
              {isAuthenticated ? (
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-2 p-1.5 text-olive-600 hover:text-olive-900 hover:bg-olive-50 rounded-xl transition-all"
                  >
                    <div className="w-9 h-9 bg-gradient-to-br from-olive-100 to-olive-200 rounded-full flex items-center justify-center">
                      <User className="h-4.5 w-4.5 text-olive-600" />
                    </div>
                  </button>

                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-strong border border-cream-200 py-2 animate-scale-in">
                      <div className="px-4 py-3 border-b border-cream-100">
                        <p className="text-sm font-bold text-olive-900">{user?.name || 'User'}</p>
                        <p className="text-xs text-cream-600 truncate">{user?.email}</p>
                      </div>
                      <Link
                        to="/profile"
                        className="flex items-center gap-2.5 px-4 py-2.5 text-olive-700 hover:bg-cream-100 transition-colors"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <User className="h-4 w-4" />
                        Profile
                      </Link>
                      <Link
                        to="/my-orders"
                        className="flex items-center gap-2.5 px-4 py-2.5 text-olive-700 hover:bg-cream-100 transition-colors"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <Package className="h-4 w-4" />
                        My Orders
                      </Link>
                      <div className="border-t border-cream-100 mt-1 pt-1">
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-2.5 w-full px-4 py-2.5 text-terracotta-500 hover:bg-terracotta-50 transition-colors"
                        >
                          <LogOut className="h-4 w-4" />
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <Link to="/login">
                    <Button variant="ghost" size="sm" className="text-olive-700 hover:bg-olive-50">
                      Login
                    </Button>
                  </Link>
                  <Link to="/register">
                    <Button size="sm" className="bg-olive-700 hover:bg-olive-800">
                      Register
                    </Button>
                  </Link>
                </div>
              )}

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2.5 text-olive-600 hover:bg-olive-50 rounded-xl transition-all"
                aria-label="Menu"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ===== Mobile Menu ===== */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-cream-200 shadow-soft animate-fade-in-down">
          <div className="px-4 py-4 space-y-1">
            <Link
              to="/"
              className="block px-4 py-3 text-olive-700 hover:bg-cream-100 rounded-xl font-medium transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>

            {/* Mobile Categories */}
            <div className="px-4 pt-2 pb-1">
              <p className="text-xs font-bold text-olive-900 uppercase tracking-wide mb-2">Categories</p>
            </div>
            {displayCategoryGroups.map((group) => (
              <div key={group.title} className="mb-3">
                <div className="flex items-center gap-2 px-4 py-1.5">
                  <span className="text-olive-600">{group.icon}</span>
                  <span className="text-xs font-semibold text-olive-800">{group.title}</span>
                </div>
                <div className="pl-8 space-y-0.5">
                  {group.categories.map((cat) => (
                    <Link
                      key={cat.name}
                      to={`/shop?category=${encodeURIComponent(cat.name)}`}
                      className="flex items-center gap-2 px-4 py-2 text-olive-600 hover:bg-cream-100 rounded-lg transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <span className="text-base">{cat.emoji}</span>
                      <span className="text-sm font-medium">{cat.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <Link
              to="/shop"
              className="block px-4 py-3 text-olive-700 hover:bg-cream-100 rounded-xl font-medium transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              All Products
            </Link>
            <Link
              to="/about"
              className="block px-4 py-3 text-olive-700 hover:bg-cream-100 rounded-xl font-medium transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/contact"
              className="block px-4 py-3 text-olive-700 hover:bg-cream-100 rounded-xl font-medium transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>

            {!isAuthenticated && (
              <div className="pt-3 border-t border-cream-200 flex gap-2">
                <Link to="/login" className="flex-1">
                  <Button variant="outline" size="sm" className="w-full border-olive-700 text-olive-700">
                    Login
                  </Button>
                </Link>
                <Link to="/register" className="flex-1">
                  <Button size="sm" className="w-full bg-olive-700 hover:bg-olive-800">
                    Register
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Contact */}
            <div className="pt-3 border-t border-cream-200 space-y-2">
              <a href="tel:+212612345678" className="flex items-center gap-2 text-olive-600 text-sm px-4">
                <Phone className="h-4 w-4" />
                +212 612 345 678
              </a>
              <a href="mailto:contact@cooperative-azilal.com" className="flex items-center gap-2 text-olive-600 text-sm px-4">
                <Mail className="h-4 w-4" />
                contact@cooperative-azilal.com
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
