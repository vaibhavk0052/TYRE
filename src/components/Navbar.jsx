import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, Home, Info, Wrench, Star, Users, Image, MessageSquare, Globe, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, setLanguage, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navLinks = [
    { name: t('Home', 'मुख्य'), to: 'home', icon: <Home size={18} /> },
    { name: t('About Us', 'आमच्याबद्दल'), to: 'about', icon: <Info size={18} /> },
    { name: t('Services', 'सेवा'), to: 'services', icon: <Wrench size={18} /> },
    { name: t('Why Choose Us', 'आम्हीच का?'), to: 'why-choose-us', icon: <Star size={18} /> },
    { name: t('Team', 'आमची टीम'), to: 'team', icon: <Users size={18} /> },
    { name: t('Reviews', 'अभिप्राय'), to: 'reviews', icon: <MessageSquare size={18} /> },
    { name: t('Gallery', 'गॅलरी'), to: 'gallery', icon: <Image size={18} /> },
    { name: t('Contact', 'संपर्क'), to: 'contact', icon: <MessageSquare size={18} /> },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 bg-white border-b border-slate-100 ${
        isScrolled ? 'shadow-2xl py-4' : 'shadow-md py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer mr-8">
            <Link to="home" smooth={true} duration={500}>
              <div className="flex flex-col leading-none">
                <span className={`text-2xl md:text-3xl font-black tracking-tighter transition-colors text-app-dark`}>
                  {language === 'mr' ? 'सतीश ' : 'SATISH '}
                  <span className="text-primary">{language === 'mr' ? 'टायर्स' : 'TYRES'}</span>
                </span>
                <span className={`text-[10px] md:text-xs font-black tracking-[0.3em] uppercase text-slate-400`}>
                  {language === 'mr' ? 'अपोलो सुपर झोन' : 'Apollo Super Zone'}
                </span>
              </div>
            </Link>
          </div>

          <div className="hidden lg:flex flex-grow justify-center items-center">
            <div className="flex items-center space-x-4 xl:space-x-7">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth={true}
                  duration={500}
                  spy={true}
                  activeClass="text-primary border-b-2 border-primary"
                  className={`px-1 py-1 text-[13px] uppercase tracking-wide font-black transition-all cursor-pointer text-app-dark hover:text-primary relative group whitespace-nowrap`}
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
                </Link>
              ))}
            </div>
          </div>

            <div className="hidden lg:flex items-center gap-3 ml-6">
              <div className="flex bg-slate-100 p-0.5 rounded-full border border-slate-200">
                <button 
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 rounded-full text-[10px] font-black transition-all ${
                    language === 'en' ? 'bg-white shadow-sm text-primary' : 'text-slate-500 hover:text-primary'
                  }`}
                >
                  EN
                </button>
                <button 
                  onClick={() => setLanguage('mr')}
                  className={`px-3 py-1 rounded-full text-[10px] font-black transition-all ${
                    language === 'mr' ? 'bg-white shadow-sm text-primary' : 'text-slate-500 hover:text-primary'
                  }`}
                >
                  मराठी
                </button>
              </div>
              

            </div>

          {/* Mobile Menu Toggle Button */}
          <div className="lg:hidden flex items-center gap-4">
            <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
              <button 
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 rounded-md text-[10px] font-black transition-all ${
                  language === 'en' ? 'bg-white shadow-sm text-primary' : 'text-slate-500'
                }`}
              >
                EN
              </button>
              <button 
                onClick={() => setLanguage('mr')}
                className={`px-2 py-1 rounded-md text-[10px] font-black transition-all ${
                  language === 'mr' ? 'bg-white shadow-sm text-primary' : 'text-slate-500'
                }`}
              >
                मराठी
              </button>
            </div>
            <button
              onClick={() => setIsOpen(true)}
              className="text-app-dark hover:text-primary p-1 transition-colors"
              aria-label="Open Menu"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`lg:hidden fixed inset-0 z-[100] bg-white w-screen h-screen transition-transform duration-500 ease-in-out transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Mobile Menu Header */}
        <div className="flex justify-between items-center px-6 py-5 border-b border-slate-100">
          <div className="flex flex-col leading-none">
            <span className="text-xl font-black tracking-tighter text-app-dark">
              {language === 'mr' ? 'सतीश ' : 'SATISH '}
              <span className="text-primary">{language === 'mr' ? 'टायर्स' : 'TYRES'}</span>
            </span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-app-dark hover:text-primary p-2 transition-colors"
            aria-label="Close Menu"
          >
            <X size={32} />
          </button>
        </div>

        {/* Mobile Menu Links */}
        <div className="flex flex-col px-8 py-6 space-y-4 overflow-y-auto h-[calc(100vh-80px)]">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth={true}
              duration={500}
              spy={true}
              onClick={() => setIsOpen(false)}
              className="text-lg font-bold text-app-dark hover:text-primary transition-all flex items-center gap-4 py-3 border-b border-slate-100"
            >
              <span className="text-primary bg-accent p-2 rounded-lg">{link.icon}</span>
              {link.name}
            </Link>
          ))}
          

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
