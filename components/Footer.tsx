import React from 'react';
import { NavLink } from 'react-router-dom';
import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { CONTACT_DETAILS, NAV_LINKS, SERVICES } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">
              ARTHOD <span className="text-accent">TECH</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering businesses with cutting-edge digital solutions. We build brands, websites, and marketing campaigns that drive real growth.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="p-2 bg-gray-900 rounded-full hover:bg-accent transition-colors group">
                <Facebook size={20} className="text-gray-300 group-hover:text-white" />
              </a>
              <a href="#" className="p-2 bg-gray-900 rounded-full hover:bg-accent transition-colors group">
                <Instagram size={20} className="text-gray-300 group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 border-b border-gray-800 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map(link => (
                <li key={link.path}>
                  <NavLink to={link.path} className="text-gray-400 hover:text-accent transition-colors text-sm">
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 border-b border-gray-800 pb-2 inline-block">Our Services</h4>
            <ul className="space-y-3">
              {SERVICES.map(service => (
                <li key={service.id}>
                  <NavLink to="/services" className="text-gray-400 hover:text-accent transition-colors text-sm">
                    {service.title}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6 border-b border-gray-800 pb-2 inline-block">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-accent shrink-0 mt-1" />
                <span className="text-gray-400 text-sm">{CONTACT_DETAILS.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-accent shrink-0 mt-1" />
                <span className="text-gray-400 text-sm break-all">{CONTACT_DETAILS.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-accent shrink-0 mt-1" />
                <span className="text-gray-400 text-sm">{CONTACT_DETAILS.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Arthod Tech Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;