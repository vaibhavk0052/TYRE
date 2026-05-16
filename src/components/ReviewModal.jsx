import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, CheckCircle2, User, MessageSquare, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { db } from '../firebase';
import { ref, push, set } from 'firebase/database';

const ReviewModal = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    text: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const reviewRef = push(ref(db, 'reviews'));
      await set(reviewRef, {
        ...formData,
        rating,
        status: 'pending', // Admins can moderate if they want
        date: new Date().toISOString(),
        timestamp: Date.now()
      });
      setIsSubmitted(true);
      setTimeout(() => {
        onClose();
        setIsSubmitted(false);
        setFormData({ name: '', text: '' });
        setRating(5);
      }, 2000);
    } catch (error) {
      console.error("Error submitting review:", error);
      alert("Failed to submit review.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden"
          >
            {isSubmitted ? (
              <div className="p-12 text-center space-y-6">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle2 size={40} />
                </div>
                <div className="space-y-2">
                  <h2 className="text-3xl font-black text-slate-800 uppercase tracking-tight">
                    {t('Thank You!', 'धन्यवाद!')}
                  </h2>
                  <p className="text-slate-500 font-medium">
                    {t('Your review has been submitted for moderation.', 'तुमचा अभिप्राय पाठवण्यात आला आहे.')}
                  </p>
                </div>
              </div>
            ) : (
              <>
                <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                      <Star size={20} fill="currentColor" />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight">
                        {t('Write a Review', 'अभिप्राय द्या')}
                      </h2>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Share your experience</p>
                    </div>
                  </div>
                  <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-all shadow-sm text-slate-400 hover:text-slate-600">
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                  {/* Rating Stars */}
                  <div className="text-center space-y-3">
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{t('Rate your experience', 'तुमचा अनुभव निवडा')}</p>
                    <div className="flex justify-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className="transition-transform active:scale-90"
                          onMouseEnter={() => setHover(star)}
                          onMouseLeave={() => setHover(0)}
                          onClick={() => setRating(star)}
                        >
                          <Star 
                            size={32} 
                            fill={(hover || rating) >= star ? "#ef4444" : "transparent"} 
                            className={(hover || rating) >= star ? "text-primary" : "text-slate-200"}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-wider ml-1 flex items-center gap-2">
                        <User size={14} /> {t('Your Name', 'तुमचे नाव')}
                      </label>
                      <input 
                        required
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold text-slate-700"
                        placeholder={t('Enter your full name', 'तुमचे पूर्ण नाव टाका')}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-wider ml-1 flex items-center gap-2">
                        <MessageSquare size={14} /> {t('Your Feedback', 'तुमची प्रतिक्रिया')}
                      </label>
                      <textarea 
                        required
                        rows="4"
                        value={formData.text}
                        onChange={(e) => setFormData({...formData, text: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold text-slate-700 resize-none"
                        placeholder={t('Tell us what you liked about our service...', 'आमच्या सेवेबद्दल तुम्हाला काय आवडले ते सांगा...')}
                      ></textarea>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full bg-app-dark hover:bg-primary text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-primary/10 hover:shadow-primary/30 transition-all flex items-center justify-center gap-3 group"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        {t('Post Review', 'अभिप्राय पाठवा')}
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ReviewModal;
