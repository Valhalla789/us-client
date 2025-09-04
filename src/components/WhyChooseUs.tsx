import React from 'react';
import { Clock, Shield, MapPin } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: Clock,
      title: '24/7 Emergency Service',
      description: 'Available round the clock for urgent plumbing emergencies. No job too big or small.'
    },
    {
      icon: Shield,
      title: 'Licensed & Insured Technicians',
      description: 'All our professionals are fully licensed, insured, and background-checked for your peace of mind.'
    },
    {
      icon: MapPin,
      title: 'Fast Response Across Local Area',
      description: 'Quick response times throughout the region. We arrive when we say we will.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Dynamic Plumbing?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're committed to providing exceptional service with the highest standards of professionalism and reliability.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <feature.icon className="text-blue-700" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;