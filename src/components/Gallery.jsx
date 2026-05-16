import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { db } from '../firebase';
import { ref, onValue } from 'firebase/database';


const Gallery = () => {
  const { t, language } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [dynamicImages, setDynamicImages] = useState([]);

  useEffect(() => {
    const galleryRef = ref(db, 'gallery');
    const unsubscribe = onValue(galleryRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const list = Object.entries(data).map(([id, value]) => ({ id, ...value }));
        setDynamicImages(list);
      }
    });
    return () => unsubscribe();
  }, []);

  const displayImages = dynamicImages;

  const handleNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev + 1) % displayImages.length);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev - 1 + displayImages.length) % displayImages.length);
  };

  const getDisplayTitle = (img) => {
    if (!img) return "";
    return language === 'mr' ? (img.title_mr || img.title) : img.title;
  };

  return (
    <section id="gallery" className="section-padding bg-app-light">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-app-dark mb-4 uppercase tracking-tighter">
            {t('Gallery', 'गॅलरी')}
          </h2>
          <div className="h-1.5 w-24 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayImages.map((img, index) => (
            <motion.div
              key={img.id || index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative aspect-video rounded-3xl overflow-hidden cursor-pointer group shadow-xl border border-slate-100"
              onClick={() => setSelectedIndex(index)}
            >
              <img
                src={img.url}
                alt={getDisplayTitle(img)}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-app-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white backdrop-blur-[2px]">
                <Maximize2 size={32} className="mb-2 scale-50 group-hover:scale-100 transition-transform duration-300" />
                <p className="font-black uppercase tracking-widest text-xs px-4 text-center">{getDisplayTitle(img)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-white/95 flex items-center justify-center p-4 md:p-10 backdrop-blur-xl"
            onClick={() => setSelectedIndex(null)}
          >
            {/* Close Button */}
            <button
              className="absolute top-10 right-10 text-app-dark hover:text-primary transition-all hover:rotate-90 z-20"
              onClick={() => setSelectedIndex(null)}
            >
              <X size={40} />
            </button>

            {/* Navigation Arrows */}
            <button
              className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 p-3 rounded-full bg-app-dark/10 hover:bg-primary hover:text-white text-app-dark transition-all z-20"
              onClick={handlePrev}
            >
              <ChevronLeft size={32} />
            </button>
            <button
              className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 p-3 rounded-full bg-app-dark/10 hover:bg-primary hover:text-white text-app-dark transition-all z-20"
              onClick={handleNext}
            >
              <ChevronRight size={32} />
            </button>

            <motion.div
              key={selectedIndex}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="max-w-5xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={displayImages[selectedIndex].url}
                alt={getDisplayTitle(displayImages[selectedIndex])}
                className="w-full h-auto max-h-[75vh] object-contain rounded-3xl shadow-2xl border-8 border-white"
              />
              <p className="text-app-dark text-center mt-8 text-2xl md:text-3xl font-black uppercase tracking-widest">
                {getDisplayTitle(displayImages[selectedIndex])}
              </p>
              <div className="mt-4 flex gap-2">
                {displayImages.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 transition-all duration-300 rounded-full ${i === selectedIndex ? 'w-8 bg-primary' : 'w-2 bg-slate-200'}`}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
