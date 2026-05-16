import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Car, Tractor, Truck, Target, Scale, Disc, Wind, Settings, Wrench } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-scroll';
import { db } from '../firebase';
import { ref, onValue } from 'firebase/database';


const Services = () => {
  const { t } = useLanguage();
  const [dynamicServices, setDynamicServices] = useState([]);

  useEffect(() => {
    const servicesRef = ref(db, 'services');
    const unsubscribe = onValue(servicesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const list = Object.entries(data).map(([id, value]) => ({ id, ...value }));
        setDynamicServices(list);
      }
    });
    return () => unsubscribe();
  }, []);

  const defaultServices = [
    {
      icon: <Car className="w-8 h-8" />,
      title: t('Car Tyres', 'कार टायर्स'),
      desc: t('Premium and Budget tyres for all types of passenger cars.', 'सर्व प्रकारच्या पॅसेंजर कारसाठी प्रीमियम आणि बजेट टायर्स उपलब्ध.'),
      img: "https://images.unsplash.com/photo-1486006920555-c77dcf18193b?auto=format&fit=crop&q=80&w=800"
    },
    {
      icon: <Tractor className="w-8 h-8" />,
      title: t('Tractor Tyres', 'ट्रॅक्टर टायर्स'),
      desc: t('Heavy-duty tyres for all agricultural and farming needs.', 'सर्व प्रकारच्या शेतीकामासाठी मजबूत आणि टिकाऊ ट्रॅक्टर टायर्स.'),
      img: "https://images.unsplash.com/photo-1594913785162-e678ac052ddd?auto=format&fit=crop&q=80&w=800"
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: t('Truck & Bus Tyres', 'ट्रक आणि बस टायर्स'),
      desc: t('Durable tyres for heavy commercial vehicles and buses.', 'जड व्यावसायिक वाहने आणि बससाठी अधिक कार्यक्षम टायर्स.'),
      img: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: t('3D Wheel Alignment', '३डी व्हील अलाइनमेंट'),
      desc: t('Precision 3D wheel alignment for better control and safety.', 'उत्कृष्ट नियंत्रण आणि सुरक्षिततेसाठी अचूक ३डी व्हील अलाइनमेंट.'),
      img: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800"
    },
    {
      icon: <Scale className="w-8 h-8" />,
      title: t('Wheel Balancing', 'व्हील बॅलेंसिंग'),
      desc: t('Computerized wheel balancing to eliminate vibrations.', 'वाहनातील थरथराट टाळण्यासाठी कॉम्प्युटराइज्ड व्हील बॅलेंसिंग.'),
      img: "https://images.unsplash.com/photo-1552650272-b8a34e21bc4b?auto=format&fit=crop&q=80&w=800"
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: t('Tyre Changing', 'टायर चेंजिंग'),
      desc: t('Automatic tyre changing service for scratch-less fitment.', 'टायर खराब न होता सुरक्षितपणे बदलण्यासाठी ऑटोमॅटिक मशीन सेवा.'),
      img: "https://images.unsplash.com/photo-1530046339160-ce3e5b0c7a2f?auto=format&fit=crop&q=80&w=800"
    },
    {
      icon: <Wind className="w-8 h-8" />,
      title: t('Nitrogen Air Filling', 'नायट्रोजन एअर फिलिंग'),
      desc: t('Nitrogen inflation for cooler running and longer tyre life.', 'टायर थंड ठेवण्यासाठी आणि दीर्घ आयुष्यासाठी नायट्रोजन एअर.'),
      img: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&q=80&w=800"
    },
    {
      icon: <Disc className="w-8 h-8" />,
      title: t('Disc / Alloy Services', 'डिस्क / अलॉय सर्व्हिस'),
      desc: t('Professional alloy wheel polishing and disc truing.', 'अलॉय व्हील पॉलिशिंग आणि डिस्क दुरुस्तीची प्रोफेशनल सेवा.'),
      img: "https://images.unsplash.com/photo-1542362567-b058c03b4742?auto=format&fit=crop&q=80&w=800"
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: t('Puncture Repair', 'पंक्चर रिपेअर'),
      desc: t('Quick and reliable tubeless puncture repair service.', 'ट्युबलेस टायरसाठी जलद आणि विश्वासार्ह पंक्चर रिपेअर सेवा.'),
      img: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800"
    },
  ];

  const getServiceIcon = (title) => {
    const lowerTitle = (title || "").toLowerCase();
    if (lowerTitle.includes('car')) return <Car size={24} />;
    if (lowerTitle.includes('tractor')) return <Tractor size={24} />;
    if (lowerTitle.includes('truck') || lowerTitle.includes('bus')) return <Truck size={24} />;
    if (lowerTitle.includes('alignment')) return <Target size={24} />;
    if (lowerTitle.includes('balancing')) return <Scale size={24} />;
    if (lowerTitle.includes('nitrogen')) return <Wind size={24} />;
    if (lowerTitle.includes('changing') || lowerTitle.includes('fitting')) return <Disc size={24} />;
    if (lowerTitle.includes('disc') || lowerTitle.includes('alloy')) return <Settings size={24} />;
    if (lowerTitle.includes('puncture') || lowerTitle.includes('repair')) return <Wrench size={24} />;
    return <Wrench size={24} />;
  };

  const displayServices = dynamicServices.length > 0 ? dynamicServices : defaultServices;

  return (
    <section id="services" className="section-padding bg-app-accent">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-app-dark mb-4">
            {t('Our Services', 'आम्ही देत असलेल्या सेवा')}
          </h2>
          <div className="h-1.5 w-24 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayServices.map((service, index) => (
            <motion.div
              key={service.id || index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 hover:border-primary transition-all group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-app-dark/40 group-hover:bg-app-dark/20 transition-colors"></div>
                <div className="absolute top-4 right-4 bg-white p-3 rounded-2xl shadow-lg text-primary">
                  {service.id ? getServiceIcon(service.title) : (service.icon || <Wrench size={24} />)}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-black text-app-dark mb-3 uppercase tracking-tight">
                  {service.id ? t(service.title, service.title_mr) : service.title}
                </h3>
                <p className="text-slate-500 font-medium mb-6 line-clamp-2">
                  {service.id ? t(service.desc, service.desc_mr) : service.desc}
                </p>
                <Link to="contact" smooth={true} duration={500}>
                  <button className="flex items-center gap-2 text-primary font-black uppercase text-xs tracking-widest hover:gap-4 transition-all">
                    {t('Book Service', 'सर्व्हिस बुक करा')} <ArrowRight size={16} />
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ArrowRight = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14m-7-7 7 7-7 7" />
  </svg>
);

export default Services;
