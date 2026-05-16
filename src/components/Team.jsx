import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { db } from '../firebase';
import { ref, onValue } from 'firebase/database';
import { UserCheck, Calculator, ShoppingBag, ClipboardList, Target, Wrench, User } from 'lucide-react';

const Team = () => {
  const { t, language } = useLanguage();
  const [dynamicTeam, setDynamicTeam] = useState([]);

  useEffect(() => {
    const teamRef = ref(db, 'team');
    const unsubscribe = onValue(teamRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const list = Object.entries(data).map(([id, value]) => ({ id, ...value }));
        setDynamicTeam(list);
      }
    });
    return () => unsubscribe();
  }, []);

  const defaultTeams = [
    { name: t('Sales Team', 'सेल्स टीम'), icon: <ShoppingBag className="w-8 h-8" /> },
    { name: t('Accounts Department', 'अकाउंट्स विभाग'), icon: <Calculator className="w-8 h-8" /> },
    { name: t('Purchase Department', 'खरेदी विभाग'), icon: <UserCheck className="w-8 h-8" /> },
    { name: t('Service Advisors', 'सर्व्हिस ॲडव्हायझर्स'), icon: <ClipboardList className="w-8 h-8" /> },
    { name: t('Wheel Alignment Technicians', 'व्हील अलाइनमेंट तंत्रज्ञ'), icon: <Target className="w-8 h-8" /> },
    { name: t('Technical Service Staff', 'टेक्निकल सर्व्हिस स्टाफ'), icon: <Wrench className="w-8 h-8" /> },
  ];

  const displayTeam = dynamicTeam.length > 0 ? dynamicTeam : defaultTeams;

  return (
    <section id="team" className="section-padding bg-app-light">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-app-dark mb-4">
            {t('Our Team', 'आमची टीम')}
          </h2>
          <div className="h-1.5 w-24 bg-primary mx-auto rounded-full mb-6"></div>
          <p className="text-xl font-bold text-slate-600 italic">
            {t('Our goal is to provide the best service to customers.', 'ग्राहकांना सर्वोत्तम सेवा देणे हेच आमचे ध्येय आहे.')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayTeam.map((member, index) => (
            <motion.div
              key={member.id || index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl hover:shadow-2xl transition-all group flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 bg-app-accent rounded-[2rem] overflow-hidden flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all transform group-hover:rotate-6">
                {member.img ? (
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                ) : (
                  member.icon || <User className="w-10 h-10" />
                )}
              </div>
              <h3 className="text-2xl font-black text-app-dark uppercase tracking-tight mb-1">
                {language === 'mr' ? (member.name_mr || member.name) : member.name}
              </h3>
              {member.role && (
                <p className="text-sm font-bold text-primary uppercase tracking-widest mb-3">
                  {language === 'mr' ? (member.role_mr || member.role) : member.role}
                </p>
              )}
              <div className="h-1 w-10 bg-secondary rounded-full"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
