import React from 'react';
import { Wrench, Droplets, Zap, Home, Cog, Hammer } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Wrench,
      title: 'Plumbing Installation & Repair',
      description: 'Complete plumbing solutions including pipe repairs, leak detection, and system installations.'
    },
    {
      icon: Droplets,
      title: 'Bathroom & Kitchen Fixture Fitting',
      description: 'Professional installation of sinks, toilets, faucets, and all bathroom and kitchen fixtures.'
    },
    {
      icon: Cog,
      title: 'Appliance Installation',
      description: 'Expert installation of washing machines, dishwashers, and other water-connected appliances.'
    },
    {
      icon: Home,
      title: 'Water System Planning',
      description: 'Comprehensive water system design and planning for new constructions and renovations.'
    },
    {
      icon: Zap,
      title: 'Electrical Work',
      description: 'Licensed electrical services including new building wiring, outlet installation, and repairs.'
    },
    {
      icon: Hammer,
      title: 'Emergency Repairs',
      description: '24/7 emergency response for urgent plumbing and electrical issues that cant wait.'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Professional Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From simple repairs to complete installations, we handle all your plumbing and electrical needs with expertise and care.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-blue-50 p-3 rounded-lg w-fit mb-6">
                <service.icon className="text-blue-700" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;