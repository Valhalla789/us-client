import React from 'react';
import { Phone, Mail } from 'lucide-react';

const CallToAction = () => {
  return (
    <section className="py-20 bg-blue-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Need a plumber today? Call us now and get fast service.
        </h2>
        <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto">
          Don't let plumbing problems disrupt your day. Our experienced technicians are ready to help with same-day service across the local area.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="tel:+1234567890" 
            className="bg-yellow-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-600 transition-colors flex items-center justify-center gap-3 shadow-lg"
          >
            <Phone size={20} />
            Call Emergency Line
          </a>
          <a 
            href="mailto:DYNAMICFLOWPLUMBERS11@gmail.com"
            className="bg-white text-blue-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-3 shadow-lg"
          >
            <Mail size={20} />
            Email Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;