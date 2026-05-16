import React, { useState, useEffect } from 'react';
import { db, storage } from '../firebase';
import { ref, onValue, push, remove, update } from 'firebase/database';
import { ref as sRef, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { Image as ImageIcon, Plus, Trash2, Edit2, X, Save, Upload, Type, Loader2 } from 'lucide-react';
import { logActivity } from '../utils/activityLogger';

const AdminGallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    title_mr: '',
    url: ''
  });

  useEffect(() => {
    const galleryRef = ref(db, 'gallery');
    const unsubscribe = onValue(galleryRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const list = Object.entries(data).map(([id, value]) => ({ id, ...value }));
        setImages(list);
      } else {
        setImages([]);
      }
      setLoading(false);
    }, (error) => {
      console.error("Error fetching gallery:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isUploading) return;

    setIsUploading(true);
    try {
      let finalUrl = formData.url;

      if (selectedFile) {
        // Upload to 'gallery/' folder in Firebase Storage
        const fileRef = sRef(storage, `gallery/${Date.now()}_${selectedFile.name}`);
        const uploadResult = await uploadBytes(fileRef, selectedFile);
        finalUrl = await getDownloadURL(uploadResult.ref);
      }

      if (!finalUrl) {
        alert("Please select an image first.");
        setIsUploading(false);
        return;
      }

      const payload = {
        title: formData.title,
        title_mr: formData.title_mr,
        url: finalUrl,
        updatedAt: new Date().toISOString()
      };

      if (editingId) {
        await update(ref(db, `gallery/${editingId}`), payload);
        await logActivity('Updated Gallery', `Image "${payload.title}" updated`, 'image');
      } else {
        await push(ref(db, 'gallery'), payload);
        await logActivity('Added Image', `New photo "${payload.title}" added to gallery`, 'image');
      }

      setIsModalOpen(false);
      setEditingId(null);
      setSelectedFile(null);
      setFormData({ title: '', title_mr: '', url: '' });
    } catch (error) {
      console.error('Error saving image:', error);
      alert('Error: ' + (error.message || 'Failed to save image. Make sure Storage Rules are set correctly.'));
    } finally {
      setIsUploading(false);
    }
  };

  const handleEdit = (img) => {
    setFormData({
      title: img.title || '',
      title_mr: img.title_mr || '',
      url: img.url || ''
    });
    setEditingId(img.id);
    setSelectedFile(null);
    setIsModalOpen(true);
  };

  const handleDelete = async (img) => {
    if (window.confirm('Are you sure you want to delete this image?')) {
      try {
        // Try to delete from storage if it's a firebase URL
        if (img.url && img.url.includes('firebasestorage')) {
          try {
            const fileRef = sRef(storage, img.url);
            await deleteObject(fileRef);
          } catch (e) {
            console.warn('Could not delete from storage:', e);
          }
        }
        await remove(ref(db, `gallery/${img.id}`));
        await logActivity('Deleted Image', `Image "${img.title}" removed from gallery`, 'image');
      } catch (error) {
        console.error('Error deleting image:', error);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Manage Gallery</h1>
          <p className="text-slate-500">Add and edit gallery images stored in Firebase Storage folder: <code className="bg-slate-100 px-2 py-0.5 rounded text-primary">gallery/</code></p>
        </div>
        <button
          onClick={() => {
            setEditingId(null);
            setFormData({ title: '', title_mr: '', url: '' });
            setSelectedFile(null);
            setIsModalOpen(true);
          }}
          className="bg-primary hover:bg-app-dark text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-primary/20"
        >
          <Plus size={20} />
          Add Image
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : images.length === 0 ? (
        <div className="bg-white rounded-[2.5rem] border-2 border-dashed border-slate-200 p-20 text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
            <ImageIcon size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-800">Gallery is Empty</h3>
          <p className="text-slate-500">Add some images to show case your work.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img) => (
            <div key={img.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all overflow-hidden group">
              <div className="relative aspect-video bg-slate-100 overflow-hidden">
                <img src={img.url} alt={img.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-black text-lg uppercase tracking-tight leading-tight">{img.title}</h3>
                  <p className="text-xs font-bold opacity-80 mt-1">{img.title_mr}</p>
                </div>
              </div>
              <div className="p-6 flex items-center gap-3">
                <button
                  onClick={() => handleEdit(img)}
                  className="flex-1 bg-slate-50 hover:bg-primary hover:text-white text-slate-600 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                >
                  <Edit2 size={18} /> Edit
                </button>
                <button
                  onClick={() => handleDelete(img)}
                  className="w-12 h-12 bg-rose-50 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl flex items-center justify-center transition-all"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-[2.5rem] w-full max-w-xl shadow-2xl overflow-hidden border border-white/20">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight">
                {editingId ? 'Edit Image' : 'Add Image'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-all">
                <X size={24} className="text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <Type size={14} /> Title (English)
                  </label>
                  <input
                    type="text"

                    className="w-full bg-slate-50 border-none rounded-xl p-4 font-bold focus:ring-2 focus:ring-primary transition-all text-sm"
                    placeholder="e.g. Showroom Interior"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <Type size={14} /> Title (Marathi)
                  </label>
                  <input
                    type="text"

                    className="w-full bg-slate-50 border-none rounded-xl p-4 font-bold focus:ring-2 focus:ring-primary transition-all text-sm"
                    placeholder="e.g. शोरूम अंतर्गत"
                    value={formData.title_mr}
                    onChange={(e) => setFormData({ ...formData, title_mr: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <ImageIcon size={14} /> Gallery Image
                  </label>

                  {(formData.url || selectedFile) ? (
                    <div className="relative group rounded-3xl overflow-hidden border-2 border-slate-100 aspect-video shadow-sm">
                      <img
                        src={selectedFile ? URL.createObjectURL(selectedFile) : formData.url}
                        className="w-full h-full object-cover"
                        alt="Preview"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-3 backdrop-blur-[2px]">
                        <label className="bg-white text-slate-800 px-5 py-2.5 rounded-xl font-bold text-sm cursor-pointer hover:bg-primary hover:text-white transition-all shadow-lg flex items-center gap-2">
                          <Upload size={16} /> Change
                          <input
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={(e) => setSelectedFile(e.target.files[0])}
                          />
                        </label>
                      </div>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center w-full h-48 bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2rem] cursor-pointer hover:bg-primary/5 hover:border-primary/50 transition-all group">
                      <div className="flex flex-col items-center justify-center">
                        <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-slate-400 mb-3 group-hover:scale-110 group-hover:text-primary transition-all">
                          <Plus size={24} />
                        </div>
                        <p className="text-xs font-bold text-slate-500">Upload Image</p>
                      </div>
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={(e) => setSelectedFile(e.target.files[0])}
                      />
                    </label>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={isUploading}
                className="w-full bg-app-dark hover:bg-primary text-white py-4 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:shadow-primary/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isUploading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                {isUploading ? 'Uploading to storage...' : (editingId ? 'Update Image' : 'Add to Gallery')}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminGallery;
