import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { ref, onValue, push, set, remove, update } from 'firebase/database';
import { Tag, Plus, Trash2, Edit2, X, Save, AlertCircle, Type, AlignLeft, Calendar } from 'lucide-react';
import { logActivity } from '../utils/activityLogger';

const AdminOffers = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    title_mr: '',
    discount: '',
    discount_mr: '',
    description: '',
    description_mr: '',
    expiry: '',
    expiry_mr: ''
  });

  useEffect(() => {
    const offersRef = ref(db, 'offers');
    const unsubscribe = onValue(offersRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const list = Object.entries(data).map(([id, value]) => ({ id, ...value }));
        setOffers(list);
      } else {
        setOffers([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await update(ref(db, `offers/${editingId}`), formData);
        await logActivity('Updated Offer', `${formData.title} changed`, 'offer');
      } else {
        await push(ref(db, 'offers'), {
          ...formData,
          createdAt: new Date().toISOString(),
          timestamp: Date.now()
        });
        await logActivity('Created Offer', `New offer "${formData.title}" launched`, 'offer');
      }
      setIsModalOpen(false);
      setEditingId(null);
      resetForm();
    } catch (error) {
      console.error('Error saving offer:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      title_mr: '',
      discount: '',
      discount_mr: '',
      description: '',
      description_mr: '',
      expiry: '',
      expiry_mr: ''
    });
  };

  const handleEdit = (offer) => {
    setFormData({
      title: offer.title || '',
      title_mr: offer.title_mr || '',
      discount: offer.discount || '',
      discount_mr: offer.discount_mr || '',
      description: offer.description || '',
      description_mr: offer.description_mr || '',
      expiry: offer.expiry || '',
      expiry_mr: offer.expiry_mr || ''
    });
    setEditingId(offer.id);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this offer?')) {
      try {
        const offerToDelete = offers.find(o => o.id === id);
        await remove(ref(db, `offers/${id}`));
        await logActivity('Deleted Offer', `Offer "${offerToDelete?.title || 'Unknown'}" removed`, 'offer');
      } catch (error) {
        console.error('Error deleting offer:', error);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Manage Offers</h1>
          <p className="text-slate-500">Create and update dynamic promotion banners in two languages.</p>
        </div>
        <button
          onClick={() => {
            setEditingId(null);
            resetForm();
            setIsModalOpen(true);
          }}
          className="bg-primary hover:bg-app-dark text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-primary/20"
        >
          <Plus size={20} />
          New Offer
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : offers.length === 0 ? (
        <div className="bg-white rounded-[2.5rem] border-2 border-dashed border-slate-200 p-20 text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
            <Tag size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-800">No Offers Found</h3>
          <p className="text-slate-500 mb-6">Start by creating your first promotional offer.</p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="text-primary font-bold hover:underline"
          >
            Create Offer Now
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offers.map((offer) => (
            <div key={offer.id} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="bg-primary/10 text-primary p-3 rounded-2xl">
                    <Tag size={24} />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEdit(offer)}
                      className="p-2.5 hover:bg-blue-50 text-blue-600 rounded-xl transition-colors shadow-sm"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(offer.id)}
                      className="p-2.5 hover:bg-red-50 text-red-600 rounded-xl transition-colors shadow-sm"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">English</span>
                    <h3 className="text-xl font-black text-slate-800 leading-tight">{offer.title}</h3>
                    <p className="text-primary font-black text-2xl mt-1">{offer.discount}</p>
                  </div>

                  <div className="pt-4 border-t border-slate-50">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Marathi</span>
                    <h3 className="text-lg font-black text-slate-800 leading-tight">{offer.title_mr}</h3>
                    <p className="text-primary font-black text-xl mt-1">{offer.discount_mr}</p>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-2 text-xs font-black text-slate-400 bg-slate-50 px-4 py-2.5 rounded-xl w-fit">
                  <Calendar size={14} />
                  Expires: {offer.expiry} / {offer.expiry_mr}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight">
                {editingId ? 'Edit Offer' : 'Create New Offer'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-white rounded-full text-slate-400 hover:text-slate-600 transition-all shadow-sm"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto max-h-[70vh]">
              {/* English Fields */}
              <div className="bg-slate-50/50 p-6 rounded-3xl border border-slate-100 space-y-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-primary">English Details</span>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Offer Title</label>
                  <input

                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Monsoon Tyre Sale"
                    className="w-full bg-white border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Discount</label>
                    <input

                      type="text"
                      value={formData.discount}
                      onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                      placeholder="e.g. 20% OFF"
                      className="w-full bg-white border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Expiry</label>
                    <input

                      type="text"
                      value={formData.expiry}
                      onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                      placeholder="e.g. 30 June"
                      className="w-full bg-white border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Description</label>
                  <textarea

                    rows="2"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Short description..."
                    className="w-full bg-white border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold text-sm resize-none"
                  ></textarea>
                </div>
              </div>

              {/* Marathi Fields */}
              <div className="bg-slate-50/50 p-6 rounded-3xl border border-slate-100 space-y-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-primary">Marathi Details (मराठी माहिती)</span>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">शीर्षक (Title)</label>
                  <input

                    type="text"
                    value={formData.title_mr}
                    onChange={(e) => setFormData({ ...formData, title_mr: e.target.value })}
                    placeholder="उदा. मान्सून टायर सेल"
                    className="w-full bg-white border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">सवलत (Discount)</label>
                    <input

                      type="text"
                      value={formData.discount_mr}
                      onChange={(e) => setFormData({ ...formData, discount_mr: e.target.value })}
                      placeholder="उदा. २०% सूट"
                      className="w-full bg-white border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">मुदत (Expiry)</label>
                    <input

                      type="text"
                      value={formData.expiry_mr}
                      onChange={(e) => setFormData({ ...formData, expiry_mr: e.target.value })}
                      placeholder="उदा. ३० जून"
                      className="w-full bg-white border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">माहिती (Description)</label>
                  <textarea
n
                    rows="2"
                    value={formData.description_mr}
                    onChange={(e) => setFormData({ ...formData, description_mr: e.target.value })}
                    placeholder="थोडक्यात माहिती..."
                    className="w-full bg-white border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold text-sm resize-none"
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-app-dark hover:bg-primary text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-2"
              >
                <Save size={20} />
                {editingId ? 'Update Offer' : 'Launch Offer'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOffers;
