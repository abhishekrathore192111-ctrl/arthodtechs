import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SERVICES, WHY_CHOOSE_US } from '../constants';

interface HomeProps {
  onOpenConsultation: () => void;
}

const Home: React.FC<HomeProps> = ({ onOpenConsultation }) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 bg-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://picsum.photos/1920/1080?grayscale')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 to-white/100 z-0"></div>
        
        <div className="container mx-auto relative z-10 max-w-4xl text-center">
          <span className="inline-block px-4 py-2 rounded-full bg-orange-100 text-accent font-semibold text-sm mb-6 tracking-wide">
            DIGITAL GROWTH EXPERTS
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-black mb-6 leading-tight tracking-tight">
            Grow Your Business with <br className="hidden md:block"/> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500">
              Arthod Tech Solutions
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            We help startups and businesses scale through modern website development, strategic marketing, and impactful brand building.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={onOpenConsultation}
              className="px-8 py-4 bg-accent hover:bg-accentHover text-white text-lg font-bold rounded-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              Free Consultation
              <ArrowRight size={20} />
            </button>
            <button 
              onClick={() => navigate('/services')}
              className="px-8 py-4 bg-white border-2 border-gray-200 hover:border-accent text-gray-800 hover:text-accent font-bold rounded-lg transition-all flex items-center justify-center"
            >
              Explore Services
            </button>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 bg-gray-50 px-6">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
              <img 
                src="https://picsum.photos/800/600?office" 
                alt="Modern Office" 
                className="rounded-2xl shadow-2xl w-full h-auto object-cover"
              />
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl font-bold text-black mb-6">Who We Are</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Arthod Tech Solutions is a premier digital agency focused on one goal: driving your business forward. In today's fast-paced digital world, a strong online presence is not just an option—it's a necessity.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                From crafting pixel-perfect websites to managing high-ROI advertising campaigns, our team of experts works tirelessly to turn your vision into reality.
              </p>
              <ul className="space-y-3">
                {['Expert Team', 'Result Oriented', '24/7 Support'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 font-medium text-gray-800">
                    <CheckCircle2 className="text-accent" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Our Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive digital solutions tailored to meet your unique business needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service) => (
              <div key={service.id} className="p-8 rounded-2xl bg-white border border-gray-100 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 group">
                <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6 text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                  <service.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">{service.description}</p>
                <button 
                   onClick={() => navigate('/services')}
                   className="text-accent font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all"
                >
                  Learn More <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <button 
              onClick={() => navigate('/services')}
              className="px-8 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-accent transition-colors"
            >
              View All Services
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-6 bg-gray-900 text-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              We don't just deliver projects; we build partnerships for sustainable growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {WHY_CHOOSE_US.map((item, idx) => (
              <div key={idx} className="text-center p-6 rounded-xl bg-gray-800/50 backdrop-blur border border-gray-700">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6 text-accent">
                  <item.icon size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-accent text-white text-center">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Ready to Transform Your Business?</h2>
          <p className="text-orange-100 text-lg mb-10">
            Join hands with Arthod Tech Solutions and take your brand to the next level. Book your free strategy session today.
          </p>
          <button 
            onClick={onOpenConsultation}
            className="px-10 py-4 bg-white text-accent hover:bg-gray-100 font-bold rounded-full shadow-lg text-lg transition-colors"
          >
            Get Free Consultation
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;