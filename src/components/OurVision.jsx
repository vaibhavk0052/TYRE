import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Target } from 'lucide-react';

const OurVision = () => {
  const { t } = useLanguage();

  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-app-accent">
      {/* Background Animation Element */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 blur-[100px] rounded-full"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          rotate: [0, -90, 0],
        }}
        transition={{ duration: 25, repeat: Infinity }}
        className="absolute -bottom-24 -left-24 w-96 h-96 bg-secondary/5 blur-[100px] rounded-full"
      />

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center justify-center w-20 h-20 bg-primary/20 rounded-3xl text-primary mb-10 border border-primary/30"
        >
          <Target size={40} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-3xl md:text-6xl font-black text-app-dark mb-10 leading-tight uppercase tracking-tighter"
        >
          {t('Our Vision', 'आमचे ध्येय')}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="bg-white p-10 md:p-16 rounded-[3rem] border border-slate-100 shadow-2xl"
        >
          <p className="text-xl md:text-3xl font-bold text-app-dark/80 leading-relaxed italic">
            "{t(
              'To continue providing safe, reliable and modern tyre services to customers and to establish ourselves as the most trusted tyre brand in Western Maharashtra.',
              'ग्राहकांना सुरक्षित, विश्वासार्ह आणि आधुनिक टायर सेवा देत राहणे आणि पश्चिम महाराष्ट्रातील सर्वात विश्वासार्ह टायर ब्रँड म्हणून ओळख निर्माण करणे.'
            )}"
          </p>
        </motion.div>
        
        <div className="mt-12 flex justify-center gap-4">
          <div className="h-1 w-12 bg-primary rounded-full"></div>
          <div className="h-1 w-12 bg-secondary rounded-full"></div>
          <div className="h-1 w-12 bg-primary rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default OurVision;
