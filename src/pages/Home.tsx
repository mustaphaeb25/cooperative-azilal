import { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight, ShoppingBag, Leaf, Handshake, Users, Award,
  ChevronRight, Star, Quote, Play
} from 'lucide-react';
import { productsService } from '@/services/products.service';
import { categoriesService } from '@/services/categories.service';
import { cartService } from '@/services/cart.service';
import type { Product, Category } from '@/types/product.types';
import { ProductCard } from '@/components/features/ProductCard';
import { Spinner } from '@/components/ui/Spinner';
import Button from '@/components/ui/Button';
import { formatPrice } from '@/utils/formatPrice';
import { getImageUrl } from '@/utils/getImageUrl';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';

// ===== Category data with rich design =====
const categoryGroups = [
  {
    title: 'Food & Pantry',
    subtitle: 'From the heart of Azilal\'s fertile lands',
    icon: '🍽️',
    accentColor: 'olive',
    categories: [
      { name: 'Oils & Vinegars', emoji: '🫒', description: 'Cold-pressed argan & olive oils' },
      { name: 'Honey & Sweeteners', emoji: '🍯', description: 'Pure mountain honey' },
      { name: 'Spices & Herbs', emoji: '🌿', description: 'Aromatic blend of flavors' },
      { name: 'Dried Fruits & Nuts', emoji: '🥜', description: 'Naturally sun-dried goodness' },
    ],
  },
  {
    title: 'Beauty & Personal Care',
    subtitle: 'Natural beauty secrets from the Atlas',
    icon: '✨',
    accentColor: 'rose',
    categories: [
      { name: 'Facial Oils & Serums', emoji: '💧', description: 'Nourishing skin treatments' },
      { name: 'Hair Care', emoji: '💆', description: 'Strengthen & shine' },
      { name: 'Rose Water', emoji: '🌹', description: 'Refreshing toner & mist' },
      { name: 'Essential Oils', emoji: '🌸', description: 'Aromatic therapeutic oils' },
    ],
  },
];

// ===== Stats =====
const stats = [
  { value: '50+', label: 'Local Producers', icon: <Users className="h-6 w-6" /> },
  { value: '200+', label: 'Products', icon: <ShoppingBag className="h-6 w-6" /> },
  { value: '1,000+', label: 'Happy Customers', icon: <HeartIcon /> },
  { value: '100%', label: 'Authentic', icon: <Award className="h-6 w-6" /> },
];

function HeartIcon() {
  return (
    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

// ===== Testimonials =====
const testimonials = [
  {
    name: 'Fatima E.',
    role: 'Loyal Customer',
    content: 'The honey is absolutely divine! You can taste the authenticity of the mountain flowers. My family loves it.',
    rating: 5,
    image: '/src/assets/images/azilal.jpeg',
  },
  {
    name: 'Ahmed B.',
    role: 'Chef, Casablanca',
    content: 'I source all my spices and oils from this cooperative. The quality is unmatched and the story behind each product is beautiful.',
    rating: 5,
    image: '/src/assets/images/azilal.jpeg',
  },
  {
    name: 'Sophie M.',
    role: 'Beauty Blogger',
    content: 'The argan oil and rose water are game-changers for my skincare routine. Pure, natural, and effective. Highly recommend!',
    rating: 5,
    image: '/src/assets/images/azilal.jpeg',
  },
];

// Intersection Observer Hook for scroll animations
function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isInView };
}

export function Home() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const { setItems } = useCartStore();
  const { addToast } = useUIStore();
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const statsView = useInView();
  const categoriesView = useInView();
  const productsView = useInView();
  const testimonialsView = useInView();

  const handleAddToCart = async (productId: string) => {
    const token = localStorage.getItem('accessToken');
    if (!isAuthenticated || !token) {
      addToast({ type: 'warning', message: 'Please login to add items to cart' });
      return;
    }

    try {
      const res = await cartService.addItem({ productId, quantity: 1 });
      if (res.success) {
        setItems(res.data.items);
        addToast({ type: 'success', message: 'Added to cart' });
      }
    } catch (error: any) {
      const msg = error?.response?.data?.message || error?.message || 'Failed to add to cart';
      addToast({ type: 'error', message: msg });
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          productsService.getProducts({ limit: 8 }),
          categoriesService.getCategories(),
        ]);

        if (productsRes.success && productsRes.data) {
          setFeaturedProducts(productsRes.data.data || []);
        }
        if (categoriesRes.success && categoriesRes.data) {
          setCategories(categoriesRes.data);
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="overflow-hidden">
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[90vh] md:min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-olive-900 via-olive-800 to-olive-950" />
          {/* Decorative elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-72 h-72 bg-gold-400 rounded-full blur-3xl animate-float" />
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-terracotta-400 rounded-full blur-3xl animate-float animation-delay-500" />
            <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-olive-400 rounded-full blur-3xl animate-float animation-delay-300" />
          </div>
          {/* Geometric pattern overlay */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, white 1px, transparent 1px),
                                radial-gradient(circle at 75% 75%, white 1px, transparent 1px)`,
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        <div className="relative z-10 container-wide py-20 md:py-0">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text Content */}
            <div className="text-center lg:text-left">
              <div className="animate-fade-in-up">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-gold-300 text-sm font-medium mb-6 border border-white/10">
                  <Leaf className="h-4 w-4" />
                  Authentic Products from Azilal, Morocco
                </span>
              </div>

              <h1 className="animate-fade-in-up animation-delay-100">
                <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-2">
                  Discover the
                </span>
                <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6">
                  <span className="bg-gradient-to-r from-gold-300 via-gold-400 to-terracotta-400 bg-clip-text text-transparent">
                    Treasures of
                  </span>
                </span>
                <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1]">
                  Azilal
                </span>
              </h1>

              <p className="text-lg md:text-xl text-cream-300 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed animate-fade-in-up animation-delay-300">
                Handcrafted with love by local artisans and farmers. From pure argan oil to
                aromatic spices, experience nature at its finest.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start animate-fade-in-up animation-delay-400">
                <Link to="/shop">
                  <Button size="lg" className="bg-gold-400 hover:bg-gold-500 text-olive-950 font-bold px-8 py-4 text-base shadow-lg hover:shadow-xl">
                    Shop Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-base backdrop-blur-sm">
                    Our Story
                  </Button>
                </Link>
              </div>
            </div>

            {/* Visual Cards */}
            <div className="hidden lg:block animate-fade-in-right animation-delay-300">
              <div className="relative">
                {/* Main card grid */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { emoji: '🍯', name: 'Mountain Honey', bg: 'from-gold-400/20 to-gold-600/20' },
                    { emoji: '🫒', name: 'Argan Oil', bg: 'from-olive-400/20 to-olive-600/20' },
                    { emoji: '🌹', name: 'Rose Water', bg: 'from-rose-400/20 to-rose-600/20' },
                    { emoji: '🌿', name: 'Herbs & Spices', bg: 'from-terracotta-400/20 to-terracotta-600/20' },
                  ].map((item, i) => (
                    <div
                      key={item.name}
                      className={`bg-gradient-to-br ${item.bg} backdrop-blur-sm rounded-2xl p-8 border border-white/10 shadow-lg hover:scale-105 transition-transform duration-500 animate-float`}
                      style={{ animationDelay: `${i * 200}ms` }}
                    >
                      <span className="text-6xl block mb-3">{item.emoji}</span>
                      <p className="text-white font-semibold text-lg">{item.name}</p>
                    </div>
                  ))}
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-strong p-4 animate-float animation-delay-500">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-olive-100 rounded-xl flex items-center justify-center">
                      <Star className="h-6 w-6 fill-gold-400 text-gold-400" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-olive-900">4.9</p>
                      <p className="text-xs text-cream-500">500+ Reviews</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-white/30 rounded-full flex items-start justify-center p-1">
            <div className="w-1.5 h-3 bg-white/60 rounded-full animate-pulse-soft" />
          </div>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section ref={statsView.ref} className="relative -mt-1 z-20">
        <div className="container-wide">
          <div
            className={`bg-white rounded-2xl shadow-strong p-8 md:p-10 transition-all duration-700 ${
              statsView.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-olive-50 text-olive-600 rounded-xl mb-3">
                    {stat.icon}
                  </div>
                  <p className="text-3xl md:text-4xl font-bold text-olive-900 mb-1">{stat.value}</p>
                  <p className="text-sm text-cream-600 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== OUR STORY ===== */}
      <section className="section-padding bg-cream-50">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Visual side */}
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-olive-100 to-cream-200 rounded-3xl overflow-hidden">
                <img 
                  src="/src/assets/images/azilal.jpeg" 
                  alt="Azilal Atlas Mountains" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating accent */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-gold-400 to-terracotta-400 rounded-2xl -z-10" />
            </div>

            {/* Text side */}
            <div>
              <span className="inline-flex items-center gap-2 text-olive-600 font-semibold text-sm uppercase tracking-wide mb-4">
                <span className="w-8 h-0.5 bg-olive-600" />
                Our Story
              </span>
              <h2 className="section-title mb-6">
                From the{' '}
                <span className="gradient-text">Atlas Mountains</span>
                {' '}to Your Home
              </h2>
              <p className="text-cream-700 text-lg leading-relaxed mb-6">
                Cooperative Azilal was born from a simple vision: to share the extraordinary products
                of our region with the world. Nestled in the heart of the Atlas Mountains, our
                cooperative brings together over 50 local artisans and farmers.
              </p>
              <p className="text-cream-700 leading-relaxed mb-8">
                Every product tells a story — of ancient recipes passed down through generations,
                of hands that carefully harvest and craft, and of a land blessed with extraordinary
                natural beauty. When you choose Azilal, you support real families and preserve
                centuries-old traditions.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  { icon: <Leaf className="h-5 w-5" />, text: '100% Natural & Organic Products' },
                  { icon: <Handshake className="h-5 w-5" />, text: 'Fair Trade & Community Support' },
                  { icon: <Award className="h-5 w-5" />, text: 'Traditional Methods, Premium Quality' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-olive-100 text-olive-600 rounded-lg flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <span className="text-olive-800 font-medium">{item.text}</span>
                  </div>
                ))}
              </div>

              <Link to="/about">
                <Button className="bg-olive-700 hover:bg-olive-800">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section ref={categoriesView.ref} className="section-padding bg-white">
        <div className="container-wide">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 text-olive-600 font-semibold text-sm uppercase tracking-wide mb-4">
              <span className="w-8 h-0.5 bg-olive-600" />
              Browse Categories
              <span className="w-8 h-0.5 bg-olive-600" />
            </span>
            <h2 className="section-title mb-4">Explore Our Collections</h2>
            <p className="section-subtitle mx-auto">
              Two unique worlds to discover, each crafted with passion and tradition
            </p>
          </div>

          {categoryGroups.map((group, groupIndex) => {
            const groupInView = useInView(0.1);
            return (
              <div
                key={group.title}
                ref={groupInView.ref}
                className={`mb-16 last:mb-0 transition-all duration-700 ${
                  groupInView.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${groupIndex * 100}ms` }}
              >
                {/* Group header */}
                <div className="flex items-center gap-4 mb-8">
                  <span className="text-4xl">{group.icon}</span>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-olive-900">{group.title}</h3>
                    <p className="text-cream-600">{group.subtitle}</p>
                  </div>
                </div>

                {/* Category cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                  {group.categories.map((cat, i) => (
                    <Link
                      key={cat.name}
                      to={`/shop?category=${encodeURIComponent(cat.name)}`}
                      className="group relative bg-cream-50 hover:bg-white rounded-2xl p-6 md:p-8 transition-all duration-500 hover:shadow-medium hover:-translate-y-2 border border-transparent hover:border-cream-200"
                    >
                      <span className="text-5xl md:text-6xl block mb-4 transition-transform duration-500 group-hover:scale-110">
                        {cat.emoji}
                      </span>
                      <h4 className="font-bold text-olive-900 text-base md:text-lg mb-1 group-hover:text-olive-700 transition-colors">
                        {cat.name}
                      </h4>
                      <p className="text-sm text-cream-500 mb-3 line-clamp-1">{cat.description}</p>
                      <div className="flex items-center gap-1 text-terracotta-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        Discover
                        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section ref={productsView.ref} className="section-padding bg-cream-50">
        <div className="container-wide">
          <div
            className={`flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4 transition-all duration-700 ${
              productsView.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div>
              <span className="inline-flex items-center gap-2 text-olive-600 font-semibold text-sm uppercase tracking-wide mb-4">
                <span className="w-8 h-0.5 bg-olive-600" />
                Curated Selection
              </span>
              <h2 className="section-title">Featured Products</h2>
              <p className="section-subtitle mt-2">Handpicked favorites from our cooperative</p>
            </div>
            <Link to="/shop">
              <Button variant="outline" className="border-olive-700 text-olive-700 hover:bg-olive-700 hover:text-white">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-16">
              <Spinner size="lg" />
            </div>
          ) : featuredProducts && featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <span className="text-6xl block mb-4">🛍️</span>
              <p className="text-cream-600 text-lg mb-4">Products coming soon!</p>
              <p className="text-cream-500">We're preparing something special for you.</p>
            </div>
          )}
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section ref={testimonialsView.ref} className="section-padding bg-olive-900 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-64 h-64 bg-gold-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-terracotta-400 rounded-full blur-3xl" />
        </div>

        <div className="container-wide relative z-10">
          <div
            className={`text-center mb-16 transition-all duration-700 ${
              testimonialsView.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="inline-flex items-center gap-2 text-gold-400 font-semibold text-sm uppercase tracking-wide mb-4">
              <span className="w-8 h-0.5 bg-gold-400" />
              Testimonials
              <span className="w-8 h-0.5 bg-gold-400" />
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              What Our Customers Say
            </h2>
            <p className="text-cream-400 max-w-2xl mx-auto text-lg">
              Real stories from people who love our products
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, i) => (
              <div
                key={i}
                className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 transition-all duration-700 hover:bg-white/10 hover:border-white/20 ${
                  testimonialsView.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 150 + 200}ms` }}
              >
                {/* Quote icon */}
                <Quote className="h-8 w-8 text-gold-400/40 mb-4" />

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, star) => (
                    <Star key={star} className="h-4 w-4 fill-gold-400 text-gold-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-cream-200 leading-relaxed mb-6 italic">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center overflow-hidden">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-cream-400">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-terracotta-500 via-terracotta-600 to-olive-800" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }} />
        </div>

        <div className="container-wide relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Taste the Authenticity?
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10">
            Join thousands of customers who have discovered the exceptional quality
            of Azilal's local products.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => navigate('/shop')}
              className="bg-white text-terracotta-600 hover:bg-cream-100 font-bold px-10 py-4 text-lg shadow-lg hover:shadow-xl rounded-lg"
            >
              Start Shopping
              <ShoppingBag className="ml-2 h-5 w-5 inline" />
            </button>
            <button 
              onClick={() => navigate('/register')}
              className="border-2 border-white text-white hover:bg-white/10 px-10 py-4 text-lg rounded-lg"
            >
              Create Account
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
