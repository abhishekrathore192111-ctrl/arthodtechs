import React from 'react';
import { SERVICES } from '../constants';
import { ArrowRight } from 'lucide-react';

interface ServicesProps {
  onOpenConsultation: () => void;
}

const Services: React.FC<ServicesProps> = ({ onOpenConsultation }) => {
  return (
    <div className="pt-20">
      {/* Header */}
      <div className="bg-gray-50 py-16 px-6">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold text-black mb-4">Our Services</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            End-to-end digital solutions designed to elevate your brand presence.
          </p>
        </div>
      </div>

      {/* Service List */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="group bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                     <div className="bg-accent p-2 rounded-lg inline-flex mb-2">
                        <service.icon size={20} />
                     </div>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6 text-sm leading-relaxed min-h-[80px]">
                    {service.description}
                  </p>
                  <button 
                    onClick={onOpenConsultation}
                    className="w-full py-3 border border-accent text-accent font-semibold rounded-lg hover:bg-accent hover:text-white transition-colors flex items-center justify-center gap-2"
                  >
                    Get Quote <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-gray-900 py-16 px-6">
          <div className="container mx-auto text-center">
              <h2 className="text-3xl font-bold text-white mb-6">Unsure which service you need?</h2>
              <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
                  Let us analyze your business and suggest the best roadmap for digital growth.
              </p>
              <button 
                onClick={onOpenConsultation}
                className="px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors"
              >
                  Schedule a Free Call
              </button>
          </div>
      </section>
    </div>
  );
};

export default Services;