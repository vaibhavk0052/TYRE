import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { ref, onValue, remove, update } from 'firebase/database';
import { Mail, Phone, Calendar, Trash2, User, Clock, MessageSquare, Wrench, CheckCircle } from 'lucide-react';
import { logActivity } from '../utils/activityLogger';

const AdminInquiries = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const inquiriesRef = ref(db, 'enquiries');
    const unsubscribe = onValue(inquiriesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const list = Object.entries(data).map(([id, value]) => ({ id, ...value }));
        // Sort by timestamp descending
        list.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        setInquiries(list);
      } else {
        setInquiries([]);
      }
      setLoading(false);
    }, (error) => {
      console.error("Error fetching inquiries:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this inquiry?')) {
      try {
        const inquiry = inquiries.find(i => i.id === id);
        await remove(ref(db, `enquiries/${id}`));
        await logActivity('Inquiry Deleted', `Booking request from ${inquiry?.name || 'Customer'} removed`, 'inquiry');
      } catch (error) {
        console.error('Error deleting inquiry:', error);
      }
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    try {
      const inquiry = inquiries.find(i => i.id === id);
      const newStatus = currentStatus === 'completed' ? 'pending' : 'completed';
      await update(ref(db, `enquiries/${id}`), { status: newStatus });
      await logActivity('Inquiry Status Updated', `Booking by ${inquiry?.name || 'Customer'} marked as ${newStatus}`, 'inquiry');
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const pendingCount = inquiries.filter(i => i.status === 'pending').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-800">Booking Inquiries</h1>
          <p className="text-slate-500">Manage and respond to appointment requests from the website.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white px-4 py-2 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-2">
            <span className="flex h-3 w-3 rounded-full bg-emerald-500"></span>
            <span className="text-sm font-bold text-slate-600">{inquiries.length} Total</span>
          </div>
          {pendingCount > 0 && (
            <div className="bg-amber-50 px-4 py-2 rounded-2xl border border-amber-100 shadow-sm flex items-center gap-2">
              <span className="flex h-3 w-3 rounded-full bg-amber-500 animate-pulse"></span>
              <span className="text-sm font-bold text-amber-700">{pendingCount} New Requests</span>
            </div>
          )}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : inquiries.length === 0 ? (
        <div className="bg-white rounded-[2.5rem] border-2 border-dashed border-slate-200 p-20 text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
            <Mail size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-800">No Inquiries Yet</h3>
          <p className="text-slate-500">When customers book appointments, they will appear here.</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {inquiries.map((inquiry) => (
            <div 
              key={inquiry.id} 
              className={`bg-white rounded-[2rem] border transition-all duration-300 overflow-hidden flex flex-col md:flex-row group ${
                inquiry.status === 'completed' ? 'border-slate-100 opacity-75' : 'border-primary/20 shadow-md ring-1 ring-primary/5'
              }`}
            >
              <div className="bg-slate-50/50 p-8 md:w-72 flex flex-col justify-center border-b md:border-b-0 md:border-r border-slate-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${inquiry.status === 'completed' ? 'bg-slate-200 text-slate-500' : 'bg-primary/10 text-primary'}`}>
                    <User size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Customer</p>
                    <h3 className="font-bold text-slate-800 truncate">{inquiry.name}</h3>
                  </div>
                </div>
                <div className="space-y-3">
                  <a href={`tel:${inquiry.phone}`} className="flex items-center gap-3 text-slate-600 hover:text-primary transition-colors">
                    <Phone size={16} />
                    <span className="text-sm font-bold">{inquiry.phone}</span>
                  </a>
                  <div className="flex items-center gap-3 text-slate-500">
                    <Clock size={16} />
                    <span className="text-xs font-medium">{formatDate(inquiry.timestamp)}</span>
                  </div>
                </div>
                {inquiry.status === 'pending' && (
                  <div className="mt-4 inline-flex items-center gap-1 bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider w-fit">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse"></span>
                    New
                  </div>
                )}
              </div>

              <div className="flex-1 p-8 flex flex-col justify-center">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Requested Service</p>
                    <div className="flex items-center gap-2 text-slate-800">
                      <Wrench size={18} className={inquiry.status === 'completed' ? 'text-slate-400' : 'text-primary'} />
                      <span className={`font-bold text-lg ${inquiry.status === 'completed' ? 'text-slate-500' : ''}`}>
                        {inquiry.service || 'General Inquiry'}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Customer Message</p>
                    <div className="flex items-start gap-2 text-slate-600">
                      <MessageSquare size={18} className="mt-1 flex-shrink-0" />
                      <p className={`italic font-medium ${inquiry.status === 'completed' ? 'text-slate-400' : ''}`}>
                        {inquiry.message || 'No additional details provided.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-slate-50/30 flex md:flex-col items-center justify-center gap-4 md:border-l border-slate-100">
                <button 
                  onClick={() => handleToggleStatus(inquiry.id, inquiry.status)}
                  className={`p-4 rounded-2xl transition-all shadow-sm hover:shadow-md border flex items-center justify-center gap-2 ${
                    inquiry.status === 'completed' 
                    ? 'bg-slate-100 text-slate-400 border-slate-200 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200' 
                    : 'bg-white text-emerald-600 border-emerald-100 hover:bg-emerald-50'
                  }`}
                  title={inquiry.status === 'completed' ? 'Mark as Pending' : 'Mark as Done'}
                >
                  <CheckCircle size={22} className={inquiry.status === 'completed' ? 'opacity-50' : ''} />
                  <span className="md:hidden font-bold">Done</span>
                </button>
                <button 
                  onClick={() => handleDelete(inquiry.id)}
                  className="p-4 bg-white text-rose-600 rounded-2xl hover:bg-rose-50 transition-all shadow-sm hover:shadow-md border border-slate-100"
                  title="Delete Inquiry"
                >
                  <Trash2 size={22} />
                  <span className="md:hidden font-bold text-rose-600 ml-2">Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminInquiries;
