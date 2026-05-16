import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Award, Clock, Star, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const WhyChooseUs = () => {
  const { t } = useLanguage();

  const reasons = [
    t('35+ Years Experience', '३५+ वर्षांचा अनुभव'),
    t('Western Maharashtra’s Largest Apollo Super Zone', 'पश्चिम महाराष्ट्रातील सर्वात मोठे अपोलो सुपर झोन'),
    t('Authorized Apollo Tyres Dealer', 'अपोलो टायर्सचे अधिकृत विक्रेते'),
    t('All types of tyres available in stock', 'सर्व प्रकारचे टायर्स स्टॉकमध्ये उपलब्ध'),
    t('Trained Technical Staff', 'प्रशिक्षित टेक्निकल स्टाफ'),
    t('Advanced Wheel Alignment & Balancing machines', 'अत्याधुनिक व्हील अलाइनमेंट आणि बॅलेंसिंग मशीन'),
    t('Excellent Customer Service', 'उत्कृष्ट ग्राहक सेवा'),
    t('Genuine Products & Warranty Support', 'अस्सल उत्पादने आणि वॉरंटी सपोर्ट'),
  ];

  const stats = [
    { value: t('35+', '३५+'), label: t('Years Exp', 'वर्षांचा अनुभव') },
    { value: t('10k+', '१०k+'), label: t('Customers', 'समाधानी ग्राहक') },
    { value: t('50+', '५०+'), label: t('Google Reviews', 'गुगल रिव्ह्यूज') },
    { value: t('100%', '१००%'), label: t('Quality', 'खात्रीशीर दर्जा') },
  ];

  return (
    <section id="why-choose-us" className="section-padding bg-app-accent text-app-dark overflow-hidden relative">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-black mb-8 leading-tight">
              {t('Why Customers Choose Us?', 'ग्राहक आम्हालाच का पसंत करतात?')}
            </h2>
            <div className="space-y-4">
              {reasons.map((reason, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-100 hover:border-primary transition-all group"
                >
                  <CheckCircle2 className="text-primary group-hover:scale-125 transition-transform" />
                  <span className="font-bold text-lg md:text-xl text-app-dark/90">{reason}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-6 relative z-10">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-8 rounded-3xl text-center shadow-2xl"
                >
                  <p className="text-4xl md:text-6xl font-black text-primary mb-2">{stat.value}</p>
                  <p className="text-app-dark font-black uppercase text-[10px] md:text-xs tracking-widest">{stat.label}</p>
                </motion.div>
              ))}
            </div>
            
            {/* Apollo Brand Badge */}
            <div className="mt-10 bg-white p-8 rounded-3xl border-4 border-slate-50 flex items-center justify-between shadow-2xl">
              <div>
                <p className="text-app-dark font-black text-2xl leading-none">{t('APOLLO', 'अपोलो')}</p>
                <p className="text-app-dark font-black text-sm tracking-[0.2em] uppercase">{t('Super Zone', 'सुपर झोन')}</p>
              </div>
              <div className="bg-primary p-4 rounded-2xl">
                <Star className="text-white fill-white" />
              </div>
            </div>
            
            {/* Trust Badges */}
            <div className="flex gap-6 mt-8 justify-center lg:justify-start">
              <ShieldCheck size={48} className="text-secondary/50" />
              <Award size={48} className="text-secondary/50" />
              <Clock size={48} className="text-secondary/50" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
