import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, RefreshCw, HelpCircle, AlertTriangle, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Insurance = () => {
  const { t } = useLanguage();

  const insuranceItems = [
    { icon: <ShieldCheck size={40} />, title: t('Vehicle Insurance', 'वाहन विमा'), desc: t('Full coverage for cars, bikes, and commercial vehicles.', 'कार, बाईक आणि व्यावसायिक वाहनांसाठी संपूर्ण विमा संरक्षण.') },
    { icon: <RefreshCw size={40} />, title: t('Insurance Renewal', 'विमा नूतनीकरण'), desc: t('Instant paperless renewal with zero downtime.', 'झटपट पेपरलेस नूतनीकरण प्रक्रिया.') },
    { icon: <HelpCircle size={40} />, title: t('Claim Assistance', 'क्लेम असिस्टन्स'), desc: t('Expert support for hassle-free claim settlements.', 'विमा क्लेमसाठी तज्ज्ञांचे मार्गदर्शन.') },
    { icon: <AlertTriangle size={40} />, title: t('Accident Support', 'अपघात मदत'), desc: t('Emergency 24/7 support in case of accidents.', 'अपघाताच्या वेळी २४/७ आपत्कालीन मदत.') },
  ];

  return (
    <section id="insurance" className="section-padding bg-slate-50 overflow-hidden relative">
      {/* Decorative Shield Icon in background */}
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
        <ShieldCheck size={500} className="text-slate-200" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-tighter text-slate-900">
              {t('DRIVE WITH', 'प्रवास करा')} <span className="text-primary uppercase">{t('CONFIDENCE', 'आत्मविश्वासाने')}</span>
            </h2>
            <p className="text-slate-600 text-lg mb-8 font-medium">
              {t(
                "At SATISH TYRES, we don't just care for your wheels; we care for your entire journey. Our comprehensive insurance services ensure you are protected against the unexpected.",
                "सतीश टायर्समध्ये, आम्ही फक्त तुमच्या चाकांचीच नाही, तर तुमच्या संपूर्ण प्रवासाची काळजी घेतो. आमच्या सर्वसमावेशक विमा सेवा तुम्हाला अनपेक्षित संकटांपासून सुरक्षित ठेवतात."
              )}
            </p>
            
            <div className="space-y-6 mb-10">
              {insuranceItems.map((item, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-xl hover:bg-white transition-all border border-transparent hover:border-slate-200 hover:shadow-md">
                  <div className="text-primary mt-1">{item.icon}</div>
                  <div>
                    <h3 className="text-xl font-black text-slate-900 mb-1 uppercase tracking-tight italic">{item.title}</h3>
                    <p className="text-slate-500 font-medium">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn-primary group flex items-center gap-3 italic font-black uppercase tracking-widest">
              {t('GET INSURANCE QUOTE', 'विमा दर जाणून घ्या')}
              <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-primary aspect-video rounded-3xl overflow-hidden shadow-2xl shadow-red-500/20 relative group">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-500"></div>
              <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-8">
                <ShieldCheck size={80} className="text-white mb-6 animate-pulse" />
                <h3 className="text-3xl font-black text-white mb-4 uppercase italic tracking-tighter">
                  {t('Partnered with Top Insurers', 'प्रमुख विमा कंपन्यांसोबत भागीदारी')}
                </h3>
                <p className="text-white/90 font-black uppercase tracking-[0.2em] text-xs">HDFC ERGO | ICICI LOMBARD | TATA AIG</p>
              </div>
            </div>
            
            {/* Stats Badge */}
            <div className="lg:absolute -bottom-10 -left-10 bg-white p-6 md:p-8 rounded-2xl border border-slate-100 shadow-2xl mt-8 lg:mt-0 text-center lg:text-left">
              <p className="text-3xl md:text-4xl font-black text-slate-900 mb-1 italic">{t('99.8%', '९९.८%')}</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-primary">{t('Claim Ratio', 'क्लेम रेशो')}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Insurance;
