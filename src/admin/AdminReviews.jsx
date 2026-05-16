import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { ref, onValue, remove, update } from 'firebase/database';
import { 
  Star, 
  Trash2, 
  CheckCircle, 
  XCircle, 
  MessageSquare, 
  Search,
  User,
  Calendar,
  Filter
} from 'lucide-react';
import { logActivity } from '../utils/activityLogger';

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all'); // all, pending, approved

  useEffect(() => {
    const reviewsRef = ref(db, 'reviews');
    const unsubscribe = onValue(reviewsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const list = Object.entries(data)
          .map(([id, value]) => ({ id, ...value }))
          .sort((a, b) => b.timestamp - a.timestamp);
        setReviews(list);
      } else {
        setReviews([]);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      const review = reviews.find(r => r.id === id);
      await update(ref(db, `reviews/${id}`), { status });
      await logActivity('Review Status Changed', `Review by ${review?.name || 'Customer'} marked as ${status}`, 'review');
    } catch (error) {
      console.error("Error updating review status:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        const reviewToDelete = reviews.find(r => r.id === id);
        await remove(ref(db, `reviews/${id}`));
        await logActivity('Review Deleted', `Review by ${reviewToDelete?.name || 'Customer'} removed`, 'review');
      } catch (error) {
        console.error("Error deleting review:", error);
      }
    }
  };

  const filteredReviews = reviews.filter(r => {
    const matchesSearch = r.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         r.text?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || r.status === filter;
    return matchesSearch && matchesFilter;
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Review Management</h1>
          <p className="text-slate-500">Moderate and manage customer feedback from the website.</p>
        </div>
        <div className="flex bg-white p-1 rounded-2xl border border-slate-100 shadow-sm">
          {['all', 'pending', 'approved'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-bold capitalize transition-all ${
                filter === f ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
        <Search className="text-slate-400 ml-2" size={20} />
        <input 
          type="text" 
          placeholder="Search by name or content..." 
          className="flex-1 bg-transparent border-none outline-none font-medium"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="bg-slate-100 px-4 py-2 rounded-xl text-slate-500 font-bold text-sm">
          {filteredReviews.length} Reviews
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : filteredReviews.length === 0 ? (
        <div className="bg-white rounded-[2.5rem] border-2 border-dashed border-slate-200 p-20 text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
            <MessageSquare size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-800">No Reviews Found</h3>
          <p className="text-slate-500">Reviews will appear here once customers submit them.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredReviews.map((review) => (
            <div 
              key={review.id} 
              className={`bg-white rounded-[2rem] border-2 transition-all p-8 flex flex-col ${
                review.status === 'pending' ? 'border-amber-100 bg-amber-50/10' : 'border-slate-50 hover:border-primary/20'
              }`}
            >
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400">
                    <User size={24} />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-800 uppercase tracking-tight">{review.name}</h3>
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-400 mt-1">
                      <Calendar size={14} />
                      {formatDate(review.date)}
                    </div>
                  </div>
                </div>
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      fill={i < review.rating ? "currentColor" : "transparent"} 
                      className={i < review.rating ? "text-amber-400" : "text-slate-200"}
                    />
                  ))}
                </div>
              </div>

              <p className="text-slate-600 font-medium italic mb-8 leading-relaxed">
                "{review.text}"
              </p>

              <div className="mt-auto flex items-center justify-between pt-6 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    review.status === 'approved' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'
                  }`}>
                    {review.status || 'pending'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {review.status !== 'approved' && (
                    <button 
                      onClick={() => handleUpdateStatus(review.id, 'approved')}
                      className="bg-green-500 text-white p-3 rounded-xl hover:bg-green-600 transition-all shadow-lg shadow-green-500/20"
                      title="Approve Review"
                    >
                      <CheckCircle size={18} />
                    </button>
                  )}
                  {review.status === 'approved' && (
                    <button 
                      onClick={() => handleUpdateStatus(review.id, 'pending')}
                      className="bg-amber-500 text-white p-3 rounded-xl hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/20"
                      title="Move to Pending"
                    >
                      <XCircle size={18} />
                    </button>
                  )}
                  <button 
                    onClick={() => handleDelete(review.id)}
                    className="bg-rose-50 text-rose-500 p-3 rounded-xl hover:bg-rose-500 hover:text-white transition-all"
                    title="Delete Review"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminReviews;
