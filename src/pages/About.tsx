import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MapPin, Leaf, Users, Award } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export function About() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-primary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">About Cooperative Azilal</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Connecting the world with authentic local products from the beautiful Azilal region of Morocco.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-secondary-900 mb-4">Our Mission</h2>
              <p className="text-secondary-600 mb-6">
                We are dedicated to promoting and preserving the rich heritage of Azilal's local products. 
                Our cooperative brings together local farmers, artisans, and producers to showcase the best 
                of our region to the world.
              </p>
              <p className="text-secondary-600 mb-6">
                Every purchase supports local families and helps sustain traditional practices that have 
                been passed down through generations.
              </p>
              <Link to="/shop">
                <Button>Explore Our Products</Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center">
                <MapPin className="h-8 w-8 text-primary-500 mx-auto mb-2" />
                <p className="font-semibold">Azilal Region</p>
                <p className="text-sm text-secondary-500">Heart of the Atlas</p>
              </Card>
              <Card className="p-6 text-center">
                <Leaf className="h-8 w-8 text-primary-500 mx-auto mb-2" />
                <p className="font-semibold">100% Natural</p>
                <p className="text-sm text-secondary-500">Organic Products</p>
              </Card>
              <Card className="p-6 text-center">
                <Users className="h-8 w-8 text-primary-500 mx-auto mb-2" />
                <p className="font-semibold">Local Artisans</p>
                <p className="text-sm text-secondary-500">50+ Families</p>
              </Card>
              <Card className="p-6 text-center">
                <Award className="h-8 w-8 text-primary-500 mx-auto mb-2" />
                <p className="font-semibold">Quality First</p>
                <p className="text-sm text-secondary-500">Certified Products</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-secondary-900 text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">Authenticity</h3>
              <p className="text-secondary-600">
                We ensure every product is genuine, sourced directly from local producers with transparency.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">Sustainability</h3>
              <p className="text-secondary-600">
                We support sustainable farming and production practices that protect our environment.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">Community</h3>
              <p className="text-secondary-600">
                We believe in fair trade and ensuring our producers receive fair compensation for their work.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-secondary-900 mb-4">Get in Touch</h2>
          <p className="text-secondary-600 mb-8 max-w-xl mx-auto">
            Have questions about our products or want to learn more about our cooperative? 
            We'd love to hear from you.
          </p>
          <Link to="/contact">
            <Button>Contact Us</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default About;