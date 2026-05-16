import React from 'react';
import { Link } from 'react-scroll';
import { Link as RouterLink } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe, Users, MessageSquare, ArrowUp, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t, language } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white text-app-dark pt-20 pb-10 overflow-hidden relative border-t border-slate-100">
      {/* Decorative Apollo Red Line */}
      <div className="absolute top-0 left-0 w-full h-2 bg-primary"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-black tracking-tighter uppercase">
                {language === 'mr' ? 'सतीश ' : 'SATISH '}
                <span className="text-primary">{language === 'mr' ? 'टायर्स' : 'TYRES'}</span>
              </h3>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mt-1">
                {language === 'mr' ? 'अपोलो सुपर झोन' : 'Apollo Super Zone'}
              </p>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed font-medium">
              {t(
                'Western Maharashtra’s leading Apollo Super Zone since 1991. Quality you can trust, service you can rely on.',
                '१९९१ पासून पश्चिम महाराष्ट्रातील अग्रगण्य अपोलो सुपर झोन. खात्रीशीर दर्जा आणि विश्वासार्ह सेवा.'
              )}
            </p>
            <div className="space-y-4">

              <RouterLink 
                to="/admin/login" 
                className="inline-flex items-center gap-2 bg-slate-50 text-slate-400 hover:bg-primary hover:text-white border border-slate-200 px-4 py-2 rounded-xl transition-all group shadow-sm hover:shadow-md mt-2"
              >
                <Lock size={14} className="group-hover:rotate-12 transition-transform" />
                <span className="text-[11px] font-black uppercase tracking-widest">{t('Admin Login', 'अ‍ॅडमिन लॉगिन')}</span>
              </RouterLink>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-black uppercase tracking-widest mb-8 text-primary">
              {t('Quick Links', 'द्रुत दुवे')}
            </h4>
            <ul className="space-y-4">
              {[
                { en: 'Home', mr: 'मुख्य', to: 'home' },
                { en: 'About Us', mr: 'आमच्याबद्दल', to: 'about' },
                { en: 'Services', mr: 'सेवा', to: 'services' },
                { en: 'Gallery', mr: 'गॅलरी', to: 'gallery' },
                { en: 'Contact', mr: 'संपर्क', to: 'contact' }
              ].map((item) => (
                <li key={item.en}>
                  <Link 
                    to={item.to} 
                    smooth={true} 
                    className="text-slate-500 hover:text-primary hover:translate-x-2 transition-all inline-block font-bold cursor-pointer"
                  >
                    {t(item.en, item.mr)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-black uppercase tracking-widest mb-8 text-primary">
              {t('Our Services', 'आमच्या सेवा')}
            </h4>
            <ul className="space-y-4">
              {[
                t('Wheel Alignment', 'व्हील अलाइनमेंट'),
                t('Wheel Balancing', 'व्हील बॅलेंसिंग'),
                t('Nitrogen Air', 'नायट्रोजन एअर'),
                t('Tyre Sales', 'टायर विक्री'),
                t('Puncture Repair', 'पंक्चर रिपेअर')
              ].map((service) => (
                <li key={service} className="text-slate-500 font-bold">{service}</li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-black uppercase tracking-widest mb-8 text-primary">
              {t('Contact Info', 'संपर्क माहिती')}
            </h4>
            <ul className="space-y-6">
              <li className="flex gap-4 items-start group">
                <MapPin className="text-primary mt-1" size={20} />
                <span className="text-slate-500 font-medium group-hover:text-app-dark transition-colors">
                  {t('Datt Mal, Tasgaon – Sangli Road, Tasgaon', 'दत्त माळ, तासगाव – सांगली रोड, तासगाव')}
                </span>
              </li>
              <li className="flex gap-4 items-center group">
                <Phone className="text-primary" size={20} />
                <span className="text-slate-500 font-medium group-hover:text-app-dark transition-colors">{t('9822252284', '९८२२२५२२८४')}</span>
              </li>
              <li className="flex gap-4 items-center group">
                <Mail className="text-primary" size={20} />
                <span className="text-slate-500 font-medium group-hover:text-app-dark transition-colors">info@satishtyres.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest leading-relaxed">
              © {t(new Date().getFullYear().toString(), '२०२६')} {t('Satish Tyres', 'सतीश टायर्स')}. {t('All Rights Reserved.', 'सर्व हक्क राखीव.')} 
              <span className="mx-2 hidden md:inline">|</span>
              <span className="block md:inline mt-1 md:mt-0">
                {t('Designed by', 'डिझाइन केलेले')} {t('Vaibhav Kolekar', 'वैभव कोळेकर')}
              </span>
            </p>
          </div>
          
          <button 
            onClick={scrollToTop}
            className="bg-primary hover:bg-app-dark text-white p-4 rounded-2xl transition-all shadow-xl group"
          >
            <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
