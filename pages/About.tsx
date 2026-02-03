import React from 'react';
import { Target, Rocket, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface AboutProps {
  onOpenConsultation: () => void;
}

const About: React.FC<AboutProps> = ({ onOpenConsultation }) => {
  return (
    <div className="pt-20">
      {/* Header */}
      <div className="bg-gray-50 py-16 px-6">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold text-black mb-4">About Us</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Get to know the team dedicated to your digital success.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
                <div className="grid grid-cols-2 gap-4">
                    <img src="https://picsum.photos/400/500?random=10" className="rounded-2xl shadow-lg mt-8 w-full" alt="Team working" />
                    <img src="https://picsum.photos/400/500?random=11" className="rounded-2xl shadow-lg w-full" alt="Office meeting" />
                </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-black mb-6">Empowering Startups & Growing Businesses</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Arthod Tech Solutions was founded with a clear mission: to bridge the gap between businesses and modern technology. We understand the challenges that small to medium-sized enterprises face in the digital landscape.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We are not just service providers; we are growth partners. Our team brings together creativity, technical expertise, and strategic thinking to deliver solutions that actually work.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center text-accent shrink-0">
                    <Target size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">Our Mission</h3>
                    <p className="text-sm text-gray-600">To provide accessible, high-quality digital services that help Indian businesses thrive online.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center text-accent shrink-0">
                    <Rocket size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">Our Vision</h3>
                    <p className="text-sm text-gray-600">To become the most trusted digital transformation agency for startups in India.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                   <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center text-accent shrink-0">
                    <Users size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">Our Focus</h3>
                    <p className="text-sm text-gray-600">Startups, small businesses, and brands looking to scale rapidly.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Trust */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
             {[
                { label: 'Happy Clients', value: '50+' },
                { label: 'Projects Done', value: '100+' },
                { label: 'Years Experience', value: '4+' },
                { label: 'Team Members', value: '10+' },
             ].map((stat, idx) => (
                <div key={idx}>
                    <div className="text-4xl font-bold text-accent mb-2">{stat.value}</div>
                    <div className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</div>
                </div>
             ))}
           </div>
        </div>
      </section>
    </div>
  );
};

export default About;