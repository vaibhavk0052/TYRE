import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const CustomerTrust = () => {
  const { t } = useLanguage();

  const metrics = [
    { label: t('Google Reviews', 'गुगल रिव्ह्यूज'), value: t('50+', '५०+') },
    { label: t('Satisfied Customers', 'समाधानी ग्राहक'), value: t('10,000+', '१०,०००+') },
    { label: t('Years of Trust', 'वर्षांचा विश्वास'), value: t('35+', '३५+') },
  ];

  const testimonials = [
    {
      name: t("Rahul Patil", "राहुल पाटील"),
      text: t(
        "Best service in Tasgaon. The technicians are very professional and helpful.",
        "तासगावमधील सर्वोत्तम सेवा. तंत्रज्ञ अतिशय व्यावसायिक आणि मदतीला तत्पर आहेत."
      ),
      rating: 5
    },
    {
      name: t("Sanjay Deshmukh", "संजय देशमुख"),
      text: t(
        "Genuine products and fair pricing. Highly recommended for wheel alignment.",
        "खात्रीशीर उत्पादने आणि योग्य दर. व्हील अलाइनमेंटसाठी नक्कीच भेट द्या."
      ),
      rating: 5
    }
  ];

  return (
    <section className="section-padding bg-app-accent">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-app-dark mb-4">
            {t('Customer Trust', 'ग्राहकांचा विश्वास')}
          </h2>
          <div className="h-1.5 w-24 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl shadow-xl text-center border-b-4 border-primary"
            >
              <h3 className="text-5xl font-black text-app-dark mb-2">{metric.value}</h3>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">{metric.label}</p>
              <div className="flex justify-center gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-secondary fill-secondary" />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testi, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-[2rem] shadow-2xl relative border border-slate-100"
            >
              <Quote className="text-primary/10 absolute top-8 right-8 w-16 h-16" />
              <div className="flex gap-1 mb-4">
                {[...Array(testi.rating)].map((_, i) => (
                  <Star key={i} size={18} className="text-secondary fill-secondary" />
                ))}
              </div>
              <p className="text-lg text-slate-600 font-medium italic mb-6">"{testi.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-app-dark rounded-full flex items-center justify-center text-white font-black">
                  {testi.name[0]}
                </div>
                <div>
                  <p className="font-black text-app-dark">{testi.name}</p>
                  <div className="flex items-center gap-1 text-green-500 text-xs font-bold uppercase">
                    <CheckCircle size={12} /> {t('Verified Customer', 'व्हेरिफाईड कस्टमर')}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-slate-500 font-bold italic">
            {t('Thousands of satisfied customers since 1991.', '१९९१ पासून हजारो समाधानी ग्राहक.')}
          </p>
        </div>
      </div>
    </section>
  );
};

export default CustomerTrust;
