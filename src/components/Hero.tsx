import React from 'react';
import { Phone, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="pt-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Your Local 
              <span className="text-blue-700 block">Plumbing & Maintenance</span>
              <span className="text-blue-700">Experts</span>
            </h1>
            <p className="text-xl text-gray-600 mt-6 leading-relaxed">
              Fast, reliable, and affordable plumbing & electrical services. 
              Professional solutions you can trust, available 24/7 for emergencies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center lg:justify-start">
              <a 
                href="tel:+1234567890" 
                className="bg-yellow-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-600 transition-colors flex items-center justify-center gap-3 shadow-lg"
              >
                <Phone size={20} />
                Call Us Now
              </a>
              <a 
                href="mailto:DYNAMICFLOWPLUMBERS11@gmail.com"
                className="bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-800 transition-colors flex items-center justify-center gap-3 shadow-lg"
              >
                <Mail size={20} />
                Email Us
              </a>
            </div>
          </div>
          <div className="relative">
            <img 
              src="/plumbing1.jpg" 
              alt="Professional plumber at work"
              className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <Phone className="text-green-600" size={20} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">24/7 Emergency</p>
                  <p className="text-sm text-gray-600">Available anytime</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;