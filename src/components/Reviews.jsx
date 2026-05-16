import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, MessageSquare, Plus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { db } from '../firebase';
import { ref, onValue } from 'firebase/database';
import ReviewModal from './ReviewModal';

const Reviews = () => {
  const { t } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [dynamicReviews, setDynamicReviews] = useState([]);

  useEffect(() => {
    const reviewsRef = ref(db, 'reviews');
    const unsubscribe = onValue(reviewsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const list = Object.entries(data)
          .map(([id, value]) => ({ id, ...value }))
          .filter(r => r.status === 'approved' || !r.status) // Show approved ones
          .sort((a, b) => b.timestamp - a.timestamp);
        setDynamicReviews(list);
      }
    });
    return () => unsubscribe();
  }, []);

  const staticReviews = [
    {
      name: t("Vikram Mane", "विक्रम माने"),
      rating: 5,
      date: t("2 months ago", "२ महिन्यांपूर्वी"),
      text: t("Excellent service and very knowledgeable staff. Best Apollo dealer in the region.", "उत्कृष्ट सेवा आणि अतिशय अनुभवी कर्मचारी. परिसरातील सर्वोत्तम अपोलो डीलर.")
    },
    {
      name: t("Snehal Kulkarni", "स्नेहल कुलकर्णी"),
      rating: 5,
      date: t("1 month ago", "१ महिन्यापूर्वी"),
      text: t("Quick tyre change and perfect wheel alignment. Very happy with the service.", "जलद टायर बदलणे आणि अचूक व्हील अलाइनमेंट. सेवेबद्दल खूप समाधानी.")
    },
    {
      name: t("Anand Shinde", "आनंद शिंदे"),
      rating: 5,
      date: t("3 weeks ago", "३ आठवड्यांपूर्वी"),
      text: t("Great hospitality and genuine products. Highly recommended for car owners.", "उत्तम आदरातिथ्य आणि अस्सल उत्पादने. कार मालकांसाठी नक्कीच शिफारस.")
    },
    {
      name: t("Mahesh Pawar", "महेश पवार"),
      rating: 5,
      date: t("1 week ago", "१ आठवड्यापूर्वी"),
      text: t("Professional approach and modern equipment. The best in Sangli district.", "व्यावसायिक दृष्टिकोन आणि आधुनिक उपकरणे. सांगली जिल्ह्यातील सर्वोत्तम.")
    },
  ];

  const formatReviewDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch (e) {
      return dateString;
    }
  };

  const displayReviews = [...dynamicReviews, ...staticReviews].slice(0, 8);

  return (
    <section id="reviews" className="section-padding bg-white text-app-dark overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
          <div className="text-left">
            <h2 className="text-3xl md:text-5xl font-black mb-4 uppercase tracking-tighter">
              {t('Reviews', 'अभिप्राय')}
            </h2>
            <div className="h-1.5 w-24 bg-primary rounded-full mb-6"></div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-primary text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-app-dark transition-all flex items-center gap-2 shadow-lg shadow-primary/20"
            >
              <Plus size={18} /> {t('Add Your Review', 'तुमचा अभिप्राय द्या')}
            </button>
          </div>
          <div className="bg-app-accent border border-slate-100 px-8 py-6 rounded-[2.5rem] flex flex-col items-center">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-4xl font-black text-primary">{t('4.9', '४.९')}</span>
              <div className="flex text-primary">
                {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
              </div>
            </div>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{t('Based on 100+ Reviews', '१००+ अभिप्राय आधारित')}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayReviews.map((review, index) => (
            <motion.div
              key={review.id || index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-app-accent border border-slate-100 p-8 rounded-[2rem] hover:bg-white hover:shadow-2xl transition-all group flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="bg-primary/10 p-3 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <MessageSquare size={20} />
                </div>
                <div className="flex text-primary">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      fill={i < review.rating ? "currentColor" : "transparent"}
                      className={i < review.rating ? "text-primary" : "text-slate-200"}
                    />
                  ))}
                </div>
              </div>
              <p className="text-slate-600 font-medium mb-6 text-sm italic leading-relaxed flex-1 line-clamp-4 group-hover:line-clamp-none transition-all">
                "{review.text}"
              </p>
              <div className="mt-auto pt-6 border-t border-slate-200/50">
                <p className="font-black text-app-dark uppercase tracking-tight text-sm">{review.name}</p>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-1">
                  {review.id ? formatReviewDate(review.date) : review.date}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <ReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};

export default Reviews;
