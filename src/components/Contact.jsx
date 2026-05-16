import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, Calendar, CheckCircle, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { db } from '../firebase';
import { ref, push, set } from 'firebase/database';

const Contact = () => {
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', service: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const enquiriesRef = ref(db, 'enquiries');
      const newEnquiryRef = push(enquiriesRef);
      await set(newEnquiryRef, {
        ...formData,
        status: 'pending',
        timestamp: new Date().toISOString()
      });

      setShowSuccess(true);
      setFormData({ name: '', phone: '', service: '', message: '' });
    } catch (error) {
      console.error("Error submitting enquiry:", error);
      alert(t('Failed to submit inquiry. Please try again.', 'चौकशी पाठवता आली नाही. कृपया पुन्हा प्रयत्न करा.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: <MapPin />, title: t('Address', 'पत्ता'), content: t("Datt Mal, Tasgaon – Sangli Road, Tasgaon", "दत्त माळ, तासगाव – सांगली रोड, तासगाव") },
    { icon: <Phone />, title: t('Mobile / WhatsApp', 'मोबाईल / व्हॉट्सॲप'), content: t("9822252284", "९८२२२५२२८४") },
    { icon: <Clock />, title: t('Opening Hours', 'वेळ'), content: t('9 AM to 7 PM (All Days Open)', 'सकाळी ९ ते सायंकाळी ७ (सर्व दिवस खुले)') },
  ];

  return (
    <section id="contact" className="section-padding bg-app-light relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-app-dark mb-4 uppercase tracking-tighter">
            {t('Contact Us', 'संपर्क करा')}
          </h2>
          <div className="h-1.5 w-24 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid sm:grid-cols-1 gap-6 mb-12">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-6 bg-white p-8 rounded-3xl shadow-xl border border-slate-100 hover:border-primary transition-all group">
                  <div className="bg-primary/10 p-4 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="font-black text-app-dark uppercase tracking-widest text-sm mb-1">{info.title}</h4>
                    <p className="text-lg text-slate-600 font-bold">{info.content}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 mb-12">
              <a 
                href="tel:+919822252284" 
                className="bg-primary text-white flex items-center justify-center gap-3 py-6 rounded-3xl font-black uppercase tracking-widest shadow-2xl shadow-primary/30 hover:scale-105 transition-transform"
              >
                <Phone size={24} /> {t('Call Now', 'कॉल करा')}
              </a>
              <a 
                href="https://wa.me/919822252284" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white flex items-center justify-center gap-3 py-6 rounded-3xl font-black uppercase tracking-widest shadow-2xl shadow-green-500/30 hover:scale-105 transition-transform"
              >
                <MessageCircle size={24} /> {t('WhatsApp', 'व्हॉट्सॲप')}
              </a>
            </div>

            {/* Google Map */}
            <div className="rounded-[2.5rem] overflow-hidden h-80 shadow-2xl border-4 border-white">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3815.0278226394826!2d74.6056957!3d17.0223053!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc13fa4b9e781d9:0x1cf433f0ae497740!2sApollo+Tyres+-+Satish+Tyres!5e0!3m2!1sen!2sin!4v1778686104383!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy"
                title={t('Satish Tyres Location', 'सतीश टायर्स लोकेशन')}
              ></iframe>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 md:p-16 rounded-[3.5rem] shadow-2xl border border-slate-100"
          >
            <h3 className="text-3xl font-black text-app-dark mb-8 uppercase tracking-tight">
              {t('Book Appointment', 'अपॉइंटमेंट बुक करा')}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-4">{t('Full Name', 'पूर्ण नाव')}</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-app-accent border-none rounded-2xl p-5 font-bold focus:ring-2 focus:ring-primary transition-all"
                  placeholder={t('Enter your name', 'तुमचे नाव टाका')}
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-4">{t('Phone Number', 'मोबाईल नंबर')}</label>
                <input 
                  type="tel" 
                  required
                  maxLength="10"
                  pattern="[0-9]{10}"
                  className="w-full bg-app-accent border-none rounded-2xl p-5 font-bold focus:ring-2 focus:ring-primary transition-all"
                  placeholder={t('Enter 10 digit number', '१० अंकी नंबर टाका')}
                  value={formData.phone}
                  onChange={(e) => {
                    const value = e.target.value.replace(/[^0-9]/g, '');
                    if (value.length <= 10) {
                      setFormData({...formData, phone: value});
                    }
                  }}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-4">{t('Select Service', 'सेवा निवडा')}</label>
                <div className="relative">
                  <select 
                    className="w-full bg-app-accent border-none rounded-2xl p-5 font-bold focus:ring-2 focus:ring-primary transition-all appearance-none cursor-pointer"
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                  >
                    <option value="">{t('Choose a service', 'सेवा निवडा')}</option>
                    <option value="Car Tyres">{t('Car Tyres', 'कार टायर्स')}</option>
                    <option value="Tractor Tyres">{t('Tractor Tyres', 'ट्रॅक्टर टायर्स')}</option>
                    <option value="Truck/Bus Tyres">{t('Truck & Bus Tyres', 'ट्रक आणि बस टायर्स')}</option>
                    <option value="Alignment">{t('3D Wheel Alignment', '३डी व्हील अलाइनमेंट')}</option>
                    <option value="Balancing">{t('Wheel Balancing', 'व्हील बॅलेंसिंग')}</option>
                    <option value="Tyre Change">{t('Tyre Changing', 'टायर चेंजिंग')}</option>
                    <option value="Nitrogen">{t('Nitrogen Air Filling', 'नायट्रोजन एअर फिलिंग')}</option>
                    <option value="Alloy Services">{t('Disc / Alloy Services', 'डिस्क / अलॉय सर्व्हिस')}</option>
                    <option value="Puncture Repair">{t('Puncture Repair', 'पंक्चर रिपेअर')}</option>
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <Calendar size={18} />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-4">{t('Message', 'संदेश')}</label>
                <textarea 
                  rows="3"
                  className="w-full bg-app-accent border-none rounded-2xl p-5 font-bold focus:ring-2 focus:ring-primary transition-all"
                  placeholder={t('Anything else?', 'काही विशेष सांगायचे असल्यास...')}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`w-full ${isSubmitting ? 'bg-slate-400' : 'bg-app-dark hover:bg-primary'} text-white py-6 rounded-2xl font-black uppercase tracking-[0.2em] shadow-2xl transition-all flex items-center justify-center gap-3`}
              >
                {isSubmitting ? (
                  <span className="animate-pulse">{t('Submitting...', 'पाठवत आहे...')}</span>
                ) : (
                  <>
                    <Calendar size={20} /> {t('Confirm Booking', 'बुकिंग कन्फर्म करा')}
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-app-dark/60 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-[3rem] p-10 md:p-16 max-w-lg w-full text-center shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 to-teal-500"></div>
              
              <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-8 text-emerald-500">
                <CheckCircle size={56} />
              </div>
              
              <h2 className="text-3xl md:text-4xl font-black text-app-dark mb-4 uppercase tracking-tighter">
                {t('Booking Confirmed!', 'बुकिंग यशस्वी!')}
              </h2>
              
              <p className="text-slate-600 font-bold text-lg mb-10">
                {t(
                  'Your appointment has been successfully booked. Our team will contact you shortly.', 
                  'तुमची अपॉइंटमेंट यशस्वीरित्या बुक झाली आहे. आमची टीम तुमच्याशी लवकरच संपर्क करेल.'
                )}
              </p>
              
              <button 
                onClick={() => setShowSuccess(false)}
                className="w-full bg-app-dark hover:bg-primary text-white py-5 rounded-2xl font-black uppercase tracking-widest transition-all shadow-xl"
              >
                {t('Great, Thanks!', 'धन्यवाद!')}
              </button>
              
              <button 
                onClick={() => setShowSuccess(false)}
                className="absolute top-8 right-8 text-slate-300 hover:text-app-dark transition-colors"
              >
                <X size={24} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
