import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const TaglineSlider = () => {
  const { language } = useLanguage();
  const [index, setIndex] = useState(0);

  const taglines = [
    { en: "Tradition of Trust, Guarantee of Safe Journey", mr: "विश्वासाची परंपरा, सुरक्षित प्रवासाची हमी" },
    { en: "All Types of Tyres Under One Roof", mr: "सर्व प्रकारचे टायर्स एकाच छताखाली" },
    { en: "Western Maharashtra’s Trusted Apollo Super Zone", mr: "पश्चिम महाराष्ट्रातील विश्वसनीय अपोलो सुपर झोन" },
    { en: "Quality Tyres • Expert Service • Trusted Since 1991", mr: "क्वालिटी टायर्स • एक्सपर्ट सर्व्हिस • १९९१ पासून विश्वसनीय" },
    { en: "Reliable Tyre Solutions for Your Vehicle's Safety", mr: "आपल्या वाहनाच्या सुरक्षिततेसाठी विश्वासार्ह टायर समाधान" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % taglines.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [taglines.length]);

  return (
    <div className="bg-secondary py-4 md:py-6 overflow-hidden border-y border-app-dark/10">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="text-app-dark font-black text-sm md:text-2xl uppercase tracking-wider md:tracking-[0.2em]"
          >
            {language === 'en' ? taglines[index].en : taglines[index].mr}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TaglineSlider;
