import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { NAV_LINKS } from '../constants';

interface HeaderProps {
  onOpenConsultation: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenConsultation }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2 group">
           <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:scale-105 transition-transform">
             A
           </div>
           <div className={`font-bold text-xl tracking-tight transition-colors ${isScrolled ? 'text-black' : 'text-black'}`}>
             ARTHOD <span className="text-accent">TECH</span>
           </div>
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-accent ${
                  isActive ? 'text-accent font-semibold' : 'text-gray-700'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <button
            onClick={onOpenConsultation}
            className="flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-accentHover text-white text-sm font-semibold rounded-full transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            Free Consultation
            <ArrowRight size={16} />
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-gray-700"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div 
        className={`fixed inset-0 z-30 bg-white/95 backdrop-blur-lg pt-24 px-6 transform transition-transform duration-300 ease-in-out md:hidden flex flex-col items-center gap-8 ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `text-2xl font-medium transition-colors ${
                isActive ? 'text-accent' : 'text-gray-800'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
        <button
          onClick={() => {
            onOpenConsultation();
            setIsMenuOpen(false);
          }}
          className="mt-4 px-8 py-3 bg-accent hover:bg-accentHover text-white text-lg font-semibold rounded-full shadow-lg w-full max-w-xs"
        >
          Free Consultation
        </button>
      </div>
    </header>
  );
};

export default Header;