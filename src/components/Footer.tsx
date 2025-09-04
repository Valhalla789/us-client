import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-6">Dynamic Plumbing & Maintenance</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Your trusted local experts for all plumbing and electrical needs. Professional, reliable, and available 24/7 for emergencies.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-blue-600 p-3 rounded-full hover:bg-blue-700 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-pink-600 p-3 rounded-full hover:bg-pink-700 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://wa.me/1234567890" className="bg-green-600 p-3 rounded-full hover:bg-green-700 transition-colors">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Contact Information</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="text-yellow-500" size={20} />
                <div>
                  <p className="font-medium">Emergency: (555) 123-4567</p>
                  <p className="text-sm text-gray-300">24/7 Emergency Line</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-yellow-500" size={20} />
                <div>
                  <p className="font-medium">info@dynamicplumbing.com</p>
                  <p className="text-sm text-gray-300">General Inquiries</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle className="text-yellow-500" size={20} />
                <div>
                  <p className="font-medium">WhatsApp: (555) 123-4567</p>
                  <p className="text-sm text-gray-300">Quick messaging</p>
                </div>
              </div>
            </div>
          </div>

          {/* Service Area */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Service Area</h4>
            <div className="flex items-start gap-3 mb-4">
              <MapPin className="text-yellow-500 mt-1" size={20} />
              <div>
                <p className="font-medium">Local Metropolitan Area</p>
                <p className="text-sm text-gray-300 leading-relaxed">
                  We proudly serve the entire metropolitan area and surrounding communities with fast, reliable plumbing and electrical services.
                </p>
              </div>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg">
              <p className="text-sm text-gray-300">
                🚗 <strong>Fast Response Times:</strong><br />
                • City Center: 30-45 minutes<br />
                • Suburban Areas: 45-60 minutes<br />
                • Emergency Service: Available 24/7
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-12 text-center">
          <p className="text-gray-400">
            © 2024 Dynamic Plumbing and Maintenance Service Limited. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Licensed • Insured • Professional Service You Can Trust
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;