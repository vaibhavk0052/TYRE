import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Wrench, Headphones } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import shopImage from '../assets/shop.png';

const About = () => {
  const { t, language } = useLanguage();

  const features = [
    { icon: <Award className="w-8 h-8" />, title: t('35+ Years Experience', '३५+ वर्षांचा अनुभव') },
    { icon: <Users className="w-8 h-8" />, title: t('Trained Technical Staff', 'प्रशिक्षित टेक्निकल स्टाफ') },
    { icon: <Wrench className="w-8 h-8" />, title: t('Modern Machinery', 'अत्याधुनिक मशिनरी') },
    { icon: <Headphones className="w-8 h-8" />, title: t('Excellent Customer Service', 'उत्कृष्ट ग्राहक सेवा') },
  ];

  return (
    <section id="about" className="section-padding bg-app-light">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-app-dark mb-4">
            {t('About Us', 'आमच्याबद्दल')}
          </h2>
          <div className="h-1.5 w-24 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xl font-bold text-primary mb-4 italic">
              {t('Trusted Since 1991', '१९९१ पासून विश्वसनीय')}
            </p>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              {t(
                'Satish Tyres was founded by Late/Shri Pandharinath Bhimrao Surve on 25th May 1991. At that time, quality tyres were not easily available in Tasgaon and surrounding areas.',
                'सतीश टायर्सची स्थापना स्वर्गीय/श्री पंढरीनाथ भीमराव सुर्वे यांनी २५ मे १९९१ रोजी केली. त्या काळात तासगाव आणि आसपासच्या भागात दर्जेदार टायर्स सहज उपलब्ध नव्हते.'
              )}
            </p>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              {t(
                'The business was started with the aim of providing customers with the right quality, right service and all types of tyres at one place.',
                'ग्राहकांना योग्य दर्जा, योग्य सेवा आणि सर्व प्रकारचे टायर्स एकाच ठिकाणी मिळावेत या उद्देशाने हा व्यवसाय सुरू करण्यात आला.'
              )}
            </p>

            <div className="bg-app-accent p-8 rounded-2xl border-l-4 border-primary mb-8 shadow-xl">
              <h3 className="text-app-dark font-black text-xl mb-4 uppercase tracking-wider">
                {t('Today Managed By', 'आजचे व्यवस्थापन')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-100">
                  <p className="text-primary font-black">{t('Mr. Prashant Pandharinath Surve', 'श्री. प्रशांत पंढरीनाथ सुर्वे')}</p>
                  <p className="text-slate-400 text-xs uppercase font-bold tracking-widest mt-1">{t('Owner', 'मालक')}</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-100">
                  <p className="text-primary font-black">{t('Mrs. Yogita Prashant Surve', 'सौ. योगिता प्रशांत सुर्वे')}</p>
                  <p className="text-slate-400 text-xs uppercase font-bold tracking-widest mt-1">{t('Management', 'व्यवस्थापन')}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-xl hover:border-primary transition-all group">
                <div className="text-primary mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h4 className="font-black text-app-dark leading-tight uppercase text-sm md:text-base">
                  {feature.title}
                </h4>
              </div>
            ))}
            
            {/* Premium Shop Image */}
            <div className="col-span-2 mt-4 relative rounded-2xl overflow-hidden h-80 shadow-2xl border-4 border-white">
              <img 
                src={shopImage} 
                alt="Satish Tyres Storefront" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                <p className="text-white font-black italic">{t("Western Maharashtra's Premium Apollo Super Zone", "पश्चिम महाराष्ट्रातील प्रीमियम अपोलो सुपर झोन")}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
