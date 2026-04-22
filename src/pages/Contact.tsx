import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export function Contact() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-primary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Have questions about our products or want to learn more about our cooperative? 
            We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Info & Map */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-secondary-900 mb-4">Get in Touch</h2>
              <p className="text-secondary-600 mb-8">
                We're here to help! Feel free to reach out to us through any of the channels below 
                or visit us at our location in the Azilal region.
              </p>
              <div className="space-y-6">
                <Card className="p-6 flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-primary-500 mt-1" />
                  <div>
                    <p className="font-semibold text-secondary-900">Our Location</p>
                    <p className="text-secondary-600">Azilal Region, Morocco</p>
                    <p className="text-sm text-secondary-500">Heart of the Atlas Mountains</p>
                  </div>
                </Card>
                <Card className="p-6 flex items-start gap-4">
                  <Phone className="h-6 w-6 text-primary-500 mt-1" />
                  <div>
                    <p className="font-semibold text-secondary-900">Phone</p>
                    <p className="text-secondary-600">212 612 345 678</p>
                  </div>
                </Card>
                <Card className="p-6 flex items-start gap-4">
                  <Mail className="h-6 w-6 text-primary-500 mt-1" />
                  <div>
                    <p className="font-semibold text-secondary-900">Email</p>
                    <p className="text-secondary-600">contact@cooperative-azilal.ma</p>
                  </div>
                </Card>
                <Card className="p-6 flex items-start gap-4">
                  <Clock className="h-6 w-6 text-primary-500 mt-1" />
                  <div>
                    <p className="font-semibold text-secondary-900">Business Hours</p>
                    <p className="text-secondary-600">Monday - Saturday: 9:00 AM - 6:00 PM</p>
                    <p className="text-secondary-600">Sunday: Closed</p>
                  </div>
                </Card>
              </div>
            </div>

            {/* Map */}
            <div>
              <h2 className="text-3xl font-bold text-secondary-900 mb-4">Find Us</h2>
              <p className="text-secondary-600 mb-6">
                Visit our cooperative to experience our products firsthand and meet the local artisans.
              </p>
              <div className="rounded-xl overflow-hidden shadow-lg h-[400px] bg-white">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27487.456!2d-6.5!3d31.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd0!2sAzilal!5e0!3m2!1sfr!2sma!4v1600000000000!5m2!1sfr!2sma"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Cooperative Azilal Location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-secondary-900 text-center mb-4">Send Us a Message</h2>
          <p className="text-secondary-600 text-center mb-12">
            Have a question about our products or want to place a custom order? Fill out the form below and we'll get back to you.
          </p>
          <Card className="p-8">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">First Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">Last Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">Subject</label>
                <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                  <option value="">Select a topic</option>
                  <option value="product">Product Inquiry</option>
                  <option value="order">Order Question</option>
                  <option value="partnership">Partnership</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="How can we help you?"
                />
              </div>
              <Button className="w-full">Send Message</Button>
            </form>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-secondary-900 mb-4">Ready to Explore Our Products?</h2>
          <p className="text-secondary-600 mb-8 max-w-xl mx-auto">
            Discover the authentic flavors and crafts from the Azilal region.
          </p>
          <Link to="/shop">
            <Button>Shop Now</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Contact;
