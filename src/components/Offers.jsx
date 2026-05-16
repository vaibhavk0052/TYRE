import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Tag, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { db } from '../firebase';
import { ref, onValue } from 'firebase/database';

const Offers = () => {
  const { t, language } = useLanguage();
  const [dynamicOffers, setDynamicOffers] = useState([]);

  useEffect(() => {
    const offersRef = ref(db, 'offers');
    const unsubscribe = onValue(offersRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const list = Object.entries(data).map(([id, value]) => ({ id, ...value }));
        setDynamicOffers(list);
      }
    });
    return () => unsubscribe();
  }, []);

  const defaultOffers = [
    {
      title: t('Special Monsoon Offer', 'पावसाळी विशेष ऑफर'),
      description: t('Get 10% OFF on all Apollo Car Tyres. Valid till end of June.', 'सर्व Apollo कार टायर्सवर १०% सूट. जून अखेरपर्यंत वैध.'),
    },
    {
      title: t('Free Alignment Check', 'मोफत अलाइनमेंट चेक'),
      description: t('Complimentary alignment check with every new set of 4 tyres.', '४ नवीन टायर खरेदीवर अलाइनमेंट चेक मोफत.'),
    }
  ];

  const displayOffers = dynamicOffers.length > 0 ? dynamicOffers : defaultOffers;

  return (
    <section className="py-12 bg-secondary/10 border-y-4 border-secondary/20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {displayOffers.map((offer, index) => (
            <motion.div
              key={offer.id || index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-[2.5rem] shadow-xl border-2 border-dashed border-primary/30 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-primary text-white px-6 py-2 rounded-bl-3xl font-black text-xs uppercase tracking-widest">
                {t('Limited Offer', 'मर्यादित ऑफर')}
              </div>
              <div className="bg-primary/10 p-6 rounded-3xl text-primary shrink-0">
                <Tag className="w-10 h-10" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-black text-app-dark mb-2 uppercase tracking-tight">
                  {language === 'mr' ? (offer.title_mr || offer.title) : offer.title}
                  {(offer.discount || offer.discount_mr) && (
                    <span className="text-primary"> - {language === 'mr' ? (offer.discount_mr || offer.discount) : offer.discount}</span>
                  )}
                </h3>
                <p className="text-slate-500 font-bold mb-2">
                  {language === 'mr' ? (offer.description_mr || offer.description || offer.desc_mr || offer.desc) : (offer.description || offer.desc)}
                </p>
                {(offer.expiry || offer.expiry_mr) && (
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    {t('Expires', 'मुदत')}: {language === 'mr' ? (offer.expiry_mr || offer.expiry) : offer.expiry}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Offers;
