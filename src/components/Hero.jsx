import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { Phone, Calendar, ArrowRight, Shield, Award, Wrench, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Hero = () => {
  const { t, language } = useLanguage();

  const timeline = [
    { year: t('1995', '१९९५'), event: t('Apollo Tyres Official Dealership', 'अपोलो टायर्स अधिकृत शोरूम') },
    { year: t('2012', '२०१२'), event: t('Apollo Point', 'अपोलो पॉईंट') },
    { year: t('2015', '२०१५'), event: t('Apollo Zone', 'अपोलो झोन') },
    { year: t('2018', '२०१८'), event: t('Apollo Super Zone', 'अपोलो सुपर झोन') },
  ];

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-slate-50">
      {/* Background Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-white/60 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80"
          alt="Premium Car"
          className="absolute inset-0 w-full h-full object-cover opacity-30 scale-110"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 bg-app-dark text-white px-5 py-2.5 rounded-full mb-8 shadow-xl"
            >
              <span className="w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
              <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em]">
                {t("WESTERN MAHARASHTRA'S LEADING APOLLO SUPER ZONE", "पश्चिम महाराष्ट्रातील अग्रगण्य अपोलो सुपर झोन")}
              </span>
            </motion.div>

            <h1 className="text-4xl md:text-7xl lg:text-8xl font-black text-app-dark leading-tight mb-4 tracking-tighter uppercase">
              {language === 'mr' ? 'सतीश ' : 'SATISH '}
              <span className="text-primary">{language === 'mr' ? 'टायर्स' : 'TYRES'}</span>
            </h1>

            <p className="text-xl md:text-2xl text-primary font-black mb-6 max-w-xl mx-auto lg:mx-0 uppercase tracking-tighter italic">
              {t('Welcome to Satish Tyres', 'सतीश टायर्समध्ये आपले सहर्ष स्वागत')}
            </p>

            <p className="text-app-dark font-bold text-lg md:text-xl mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              {t(
                'Western Maharashtra’s Leading Apollo Super Zone Since 1991. Expert tyre solutions for all vehicles.',
                'सतीश टायर्स हे पश्चिम महाराष्ट्रातील सर्वात विश्वासार्ह आणि अत्याधुनिक टायर शोरूमपैकी एक आहे. १९९१ पासून आम्ही सातत्याने सेवा देत आहोत.'
              )}
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-12">
              <Link to="contact" smooth={true} duration={500}>
                <button className="btn-primary flex items-center gap-2 px-8 py-4 rounded-xl shadow-2xl shadow-primary/30">
                  <Calendar size={20} />
                  {t('Book Appointment', 'अपॉइंटमेंट बुक करा')}
                </button>
              </Link>
              <a
                href="https://wa.me/919822252284"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#128C7E] text-white flex items-center gap-2 px-8 py-4 rounded-xl font-bold transition-all hover:scale-105"
              >
                <MessageCircle size={20} />
                {t('WhatsApp', 'व्हॉट्सॲप')}
              </a>
            </div>

            {/* Timeline Section */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 border-t border-slate-200">
              {timeline.map((item, index) => (
                <div key={index} className="text-center lg:text-left group cursor-default">
                  <p className="text-primary font-black text-2xl group-hover:scale-110 transition-transform">{item.year}</p>
                  <p className="text-[10px] text-app-dark font-black uppercase tracking-wider mt-1">{item.event}</p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-slate-400 text-xs italic">
              {t(
                'Today, we are one of the largest Apollo Super Zones in Western Maharashtra.',
                'आज आमचे शोरूम पश्चिम महाराष्ट्रातील सर्वात मोठ्या अपोलो सुपर झोन पैकी एक आहे.'
              )}
            </p>
          </motion.div>

          {/* Animated Tyre Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end items-center lg:-mt-32"
          >
            {/* Glow Background */}
            <div className="absolute w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-primary/10 blur-[150px] rounded-full"></div>

            <div className="relative z-10">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="relative w-[280px] h-[280px] md:w-[500px] md:h-[500px] rounded-full shadow-2xl bg-white overflow-hidden flex items-center justify-center"
              >
                <img 
                  src="/apollo-tyre-mag.png" 
                  alt="Apollo Premium Tyre" 
                  className="w-full h-full object-contain scale-120"
                />
              </motion.div>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
