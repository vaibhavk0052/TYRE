import React, { useState, useEffect } from 'react';
import { db, storage } from '../firebase';
import { ref, onValue, push, set, remove, update } from 'firebase/database';
import { ref as sRef, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { 
  Plus, 
  Search, 
  Trash2, 
  Edit2, 
  Image as ImageIcon, 
  Type, 
  AlignLeft, 
  X, 
  Check, 
  Wrench, 
  Upload,
  Loader2
} from 'lucide-react';
import { logActivity } from '../utils/activityLogger';

const AdminServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    title_mr: '',
    desc: '',
    desc_mr: '',
    img: ''
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  useEffect(() => {
    const servicesRef = ref(db, 'services');
    const unsubscribe = onValue(servicesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const list = Object.entries(data).map(([id, value]) => ({ id, ...value }));
        setServices(list);
      } else {
        setServices([]);
      }
      setLoading(false);
    }, (error) => {
      console.error("Error fetching services:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleOpenModal = (service = null) => {
    if (service) {
      setEditingService(service);
      setFormData({
        title: service.title || '',
        title_mr: service.title_mr || '',
        desc: service.desc || '',
        desc_mr: service.desc_mr || '',
        img: service.img || ''
      });
    } else {
      setEditingService(null);
      setFormData({
        title: '',
        title_mr: '',
        desc: '',
        desc_mr: '',
        img: ''
      });
    }
    setSelectedFile(null);
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (isUploading) return;

    setIsUploading(true);
    
    try {
      let finalImgUrl = formData.img;

      if (selectedFile) {
        // Upload to 'services/' folder in Firebase Storage
        const fileRef = sRef(storage, `services/${Date.now()}_${selectedFile.name}`);
        const uploadResult = await uploadBytes(fileRef, selectedFile);
        finalImgUrl = await getDownloadURL(uploadResult.ref);
      }

      const payload = {
        ...formData,
        img: finalImgUrl,
        updatedAt: new Date().toISOString()
      };

      if (editingService) {
        await update(ref(db, `services/${editingService.id}`), payload);
        await logActivity('Service Modified', `${payload.title} details updated`, 'service');
      } else {
        const newServiceRef = push(ref(db, 'services'));
        await set(newServiceRef, {
          ...payload,
          createdAt: new Date().toISOString()
        });
        await logActivity('Service Added', `New service "${payload.title}" created`, 'service');
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error("Error saving service:", error);
      alert("Error: " + (error.message || "Failed to save service. Check your Storage Rules."));
    } finally {
      setIsUploading(false);
    }
  };



  const handleDelete = async (service) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        if (service.img && service.img.includes('firebasestorage')) {
          try {
            const fileRef = sRef(storage, service.img);
            await deleteObject(fileRef);
          } catch (e) {
            console.warn('Could not delete from storage:', e);
          }
        }
        await remove(ref(db, `services/${service.id}`));
        await logActivity('Service Deleted', `Service "${service.title}" removed`, 'service');
      } catch (error) {
        console.error("Error deleting service:", error);
      }
    }
  };

  const filteredServices = services.filter(s =>
    s.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.title_mr?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Services Manager</h1>
          <p className="text-slate-500">Manage your website's service offerings. Images stored in: <code className="bg-slate-100 px-2 py-0.5 rounded text-primary">services/</code></p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={() => handleOpenModal()}
            className="bg-primary text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-app-dark transition-all shadow-lg shadow-primary/20"
          >
            <Plus size={20} /> Add New Service
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
        <Search className="text-slate-400 ml-2" size={20} />
        <input
          type="text"
          placeholder="Search services by name..."
          className="flex-1 bg-transparent border-none outline-none font-medium"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="bg-slate-100 px-4 py-2 rounded-xl text-slate-500 font-bold text-sm">
          {filteredServices.length} Services
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : filteredServices.length === 0 ? (
        <div className="bg-white rounded-[2.5rem] border-2 border-dashed border-slate-200 p-20 text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
            <Wrench size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-800">No Services Found</h3>
          <p className="text-slate-500">Start by adding your first business service.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div key={service.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all overflow-hidden group">
              <div className="relative h-48 bg-slate-100">
                {service.img ? (
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-300">
                    <ImageIcon size={48} />
                    <p className="text-xs font-bold mt-2">No Image Uploaded</p>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-black text-lg uppercase leading-tight">{service.title}</h3>
                  <p className="text-xs opacity-80 font-bold truncate">{service.title_mr}</p>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <p className="text-sm text-slate-500 font-medium line-clamp-2">
                  {service.desc}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenModal(service)}
                    className="flex-1 bg-slate-50 hover:bg-primary hover:text-white text-slate-600 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                  >
                    <Edit2 size={16} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(service)}
                    className="w-12 h-12 bg-rose-50 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl flex items-center justify-center transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-[2.5rem] w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight">
                  {editingService ? 'Edit Service' : 'Add New Service'}
                </h2>
                <p className="text-sm text-slate-500">Enter the service details below.</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-all">
                <X size={24} className="text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-8 space-y-6 max-h-[70vh]">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <Type size={14} /> Title (English)
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-slate-50 border-none rounded-xl p-4 font-bold focus:ring-2 focus:ring-primary transition-all text-sm"
                    placeholder="e.g. 3D Wheel Alignment"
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
                    required
                    className="w-full bg-slate-50 border-none rounded-xl p-4 font-bold focus:ring-2 focus:ring-primary transition-all text-sm"
                    placeholder="e.g. ३डी व्हील अलाइनमेंट"
                    value={formData.title_mr}
                    onChange={(e) => setFormData({ ...formData, title_mr: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <ImageIcon size={14} /> Service Image
                </label>

                {(formData.img || selectedFile) ? (
                  <div className="relative group rounded-3xl overflow-hidden border-2 border-slate-100 aspect-video shadow-sm">
                    <img src={selectedFile ? URL.createObjectURL(selectedFile) : formData.img} className="w-full h-full object-cover" alt="Preview" />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-3 backdrop-blur-[2px]">
                      <label className="bg-white text-slate-800 px-5 py-2.5 rounded-xl font-bold text-sm cursor-pointer hover:bg-primary hover:text-white transition-all shadow-lg flex items-center gap-2">
                        <Upload size={16} /> Change
                        <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setFormData({ ...formData, img: '' });
                          setSelectedFile(null);
                        }}
                        className="bg-rose-500 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-rose-600 transition-all shadow-lg flex items-center gap-2"
                      >
                        <Trash2 size={16} /> Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center w-full h-40 bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2rem] cursor-pointer hover:bg-primary/5 hover:border-primary/50 transition-all group">
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-10 h-10 bg-white rounded-2xl shadow-sm flex items-center justify-center text-slate-400 mb-3 group-hover:scale-110 group-hover:text-primary transition-all">
                        <Plus size={20} />
                      </div>
                      <p className="text-xs font-bold text-slate-500">Upload Image</p>
                    </div>
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                  </label>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <AlignLeft size={14} /> Description (English)
                </label>
                <textarea
                  required
                  rows="2"
                  className="w-full bg-slate-50 border-none rounded-xl p-4 font-bold focus:ring-2 focus:ring-primary transition-all text-sm resize-none"
                  placeholder="Describe this service in English..."
                  value={formData.desc}
                  onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                ></textarea>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <AlignLeft size={14} /> Description (Marathi)
                </label>
                <textarea
                  required
                  rows="2"
                  className="w-full bg-slate-50 border-none rounded-xl p-4 font-bold focus:ring-2 focus:ring-primary transition-all text-sm resize-none"
                  placeholder="Describe this service in Marathi..."
                  value={formData.desc_mr}
                  onChange={(e) => setFormData({ ...formData, desc_mr: e.target.value })}
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isUploading}
                className="w-full bg-app-dark text-white py-4 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-primary transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isUploading ? <Loader2 className="animate-spin" size={20} /> : <Check size={20} />}
                {isUploading ? 'Uploading to storage...' : (editingService ? 'Update Service' : 'Create Service')}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminServices;
