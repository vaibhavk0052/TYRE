import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { useLanguage } from '../context/LanguageContext';
import tyreImg from '../assets/tyre.png';

const TyreBrands = () => {
  const { t } = useLanguage();

  const brands = [
    { name: 'MRF', price: t('₹2,500+', '₹२,५००+'), type: t('All-Season', 'ऑल-सीझन') },
    { name: 'CEAT', price: t('₹2,200+', '₹२,२००+'), type: t('Performance', 'परफॉर्मन्स') },
    { name: 'Apollo', price: t('₹2,800+', '₹२,८००+'), type: t('Off-Road', 'ऑफ-रोड') },
    { name: 'Michelin', price: t('₹4,500+', '₹४,५००+'), type: t('Premium', 'प्रीमियम') },
    { name: 'Bridgestone', price: t('₹4,200+', '₹४,२००+'), type: t('Touring', 'टुरिंग') },
    { name: 'JK Tyre', price: t('₹1,900+', '₹१,९००+'), type: t('Economy', 'इकॉनॉमी') },
    { name: 'Goodyear', price: t('₹3,500+', '₹३,५००+'), type: t('Wet Grip', 'वेट ग्रीप') },
  ];

  return (
    <section id="tyres" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-slate-900"
            >
              {t('PREMIUM', 'प्रीमियम')} <span className="text-primary">{t('TYRE BRANDS', 'टायर ब्रँड्स')}</span>
            </motion.h2>
            <div className="w-20 h-1.5 bg-primary mt-4"></div>
          </div>
          <p className="text-slate-500 max-w-md text-right hidden md:block font-medium">
            {t(
              'Authorized dealer of world-class tyre brands for passenger cars, luxury SUVs, and high-performance bikes.',
              'पॅसेंजर कार, लक्झरी एसयूव्ही आणि हाय-परफॉर्मन्स बाईक्ससाठी जागतिक दर्जाच्या टायर ब्रँड्सचे अधिकृत विक्रेते.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {brands.map((brand, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-50 p-4 rounded-2xl border border-slate-200 group hover:border-primary/50 hover:shadow-xl transition-all"
            >
              <div className="relative aspect-square mb-6 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                <div className="w-full h-full bg-white rounded-full shadow-xl flex items-center justify-center overflow-hidden">
                  <img 
                    src={tyreImg} 
                    alt={brand.name} 
                    className="w-full h-full object-contain scale-120"
                  />
                </div>
                <div className="absolute top-0 right-0 bg-primary text-white text-[9px] font-black px-3 py-1 rounded-full shadow-lg z-10">
                  {t('NEW', 'नवीन')}
                </div>
              </div>

              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight italic">{brand.name}</h3>
                  <p className="text-primary text-xs font-black uppercase tracking-widest">{brand.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-400 uppercase font-black">{t('Starts from', 'सुरुवात')}</p>
                  <p className="text-xl font-black text-slate-900">{brand.price}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex gap-2">
                <Link to="contact" smooth={true} duration={500} className="flex-1">
                  <button className="w-full btn-primary py-2 px-0 text-xs font-black italic">{t('BUY NOW', 'खरेदी करा')}</button>
                </Link>
                <button className="flex-1 btn-outline py-2 px-0 text-xs font-black italic">{t('SPECS', 'तपशील')}</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TyreBrands;
