import React, { useState, useEffect } from 'react';
import { db, storage } from '../firebase';
import { ref, onValue, push, set, remove, update } from 'firebase/database';
import { ref as sRef, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { 
  Plus, 
  Search, 
  Trash2, 
  Edit2, 
  User, 
  Type, 
  Briefcase, 
  X, 
  Check, 
  Users,
  Upload,
  Loader2,
  Image as ImageIcon
} from 'lucide-react';
import { logActivity } from '../utils/activityLogger';

const AdminTeam = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    name_mr: '',
    role: '',
    role_mr: '',
    img: ''
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  useEffect(() => {
    const teamRef = ref(db, 'team');
    const unsubscribe = onValue(teamRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const list = Object.entries(data).map(([id, value]) => ({ id, ...value }));
        setMembers(list);
      } else {
        setMembers([]);
      }
      setLoading(false);
    }, (error) => {
      console.error("Error fetching team:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleOpenModal = (member = null) => {
    if (member) {
      setEditingMember(member);
      setFormData({
        name: member.name || '',
        name_mr: member.name_mr || '',
        role: member.role || '',
        role_mr: member.role_mr || '',
        img: member.img || ''
      });
    } else {
      setEditingMember(null);
      setFormData({
        name: '',
        name_mr: '',
        role: '',
        role_mr: '',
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
        const fileRef = sRef(storage, `team/${Date.now()}_${selectedFile.name}`);
        const uploadResult = await uploadBytes(fileRef, selectedFile);
        finalImgUrl = await getDownloadURL(uploadResult.ref);
      }

      const payload = {
        ...formData,
        img: finalImgUrl,
        updatedAt: new Date().toISOString()
      };

      if (editingMember) {
        await update(ref(db, `team/${editingMember.id}`), payload);
        await logActivity('Team Member Updated', `${payload.name} details updated`, 'user');
      } else {
        const newMemberRef = push(ref(db, 'team'));
        await set(newMemberRef, {
          ...payload,
          createdAt: new Date().toISOString()
        });
        await logActivity('Team Member Added', `New member "${payload.name}" added to team`, 'user');
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error("Error saving team member:", error);
      alert("Error: " + (error.message || "Failed to save team member."));
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (member) => {
    if (window.confirm('Are you sure you want to delete this team member?')) {
      try {
        if (member.img && member.img.includes('firebasestorage')) {
          try {
            const fileRef = sRef(storage, member.img);
            await deleteObject(fileRef);
          } catch (e) {
            console.warn('Could not delete from storage:', e);
          }
        }
        await remove(ref(db, `team/${member.id}`));
        await logActivity('Team Member Deleted', `Member "${member.name}" removed`, 'user');
      } catch (error) {
        console.error("Error deleting member:", error);
      }
    }
  };

  const filteredMembers = members.filter(m =>
    m.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.name_mr?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.role?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Team Manager</h1>
          <p className="text-slate-500">Manage your staff members and their roles.</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-primary text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-app-dark transition-all shadow-lg shadow-primary/20"
        >
          <Plus size={20} /> Add Team Member
        </button>
      </div>

      <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
        <Search className="text-slate-400 ml-2" size={20} />
        <input
          type="text"
          placeholder="Search members by name or role..."
          className="flex-1 bg-transparent border-none outline-none font-medium"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="bg-slate-100 px-4 py-2 rounded-xl text-slate-500 font-bold text-sm">
          {filteredMembers.length} Members
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : filteredMembers.length === 0 ? (
        <div className="bg-white rounded-[2.5rem] border-2 border-dashed border-slate-200 p-20 text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
            <Users size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-800">No Team Members Found</h3>
          <p className="text-slate-500">Add your staff to the team list.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMembers.map((member) => (
            <div key={member.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all overflow-hidden group">
              <div className="relative h-48 bg-slate-100">
                {member.img ? (
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-300">
                    <User size={48} />
                    <p className="text-xs font-bold mt-2">No Photo</p>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-black text-lg uppercase leading-tight">{member.name}</h3>
                  <p className="text-xs opacity-80 font-bold">{member.role}</p>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenModal(member)}
                    className="flex-1 bg-slate-50 hover:bg-primary hover:text-white text-slate-600 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                  >
                    <Edit2 size={16} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(member)}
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
                  {editingMember ? 'Edit Team Member' : 'Add Team Member'}
                </h2>
                <p className="text-sm text-slate-500">Enter member details below.</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-all">
                <X size={24} className="text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-8 space-y-6 max-h-[70vh]">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <Type size={14} /> Name (English)
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-slate-50 border-none rounded-xl p-4 font-bold focus:ring-2 focus:ring-primary transition-all text-sm"
                    placeholder="e.g. John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <Type size={14} /> Name (Marathi)
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-slate-50 border-none rounded-xl p-4 font-bold focus:ring-2 focus:ring-primary transition-all text-sm"
                    placeholder="e.g. जॉन डो"
                    value={formData.name_mr}
                    onChange={(e) => setFormData({ ...formData, name_mr: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <Briefcase size={14} /> Role (English)
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-slate-50 border-none rounded-xl p-4 font-bold focus:ring-2 focus:ring-primary transition-all text-sm"
                    placeholder="e.g. Senior Technician"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <Briefcase size={14} /> Role (Marathi)
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-slate-50 border-none rounded-xl p-4 font-bold focus:ring-2 focus:ring-primary transition-all text-sm"
                    placeholder="e.g. वरिष्ठ तंत्रज्ञ"
                    value={formData.role_mr}
                    onChange={(e) => setFormData({ ...formData, role_mr: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <ImageIcon size={14} /> Member Photo
                </label>

                {(formData.img || selectedFile) ? (
                  <div className="relative group rounded-3xl overflow-hidden border-2 border-slate-100 aspect-square w-32 shadow-sm">
                    <img src={selectedFile ? URL.createObjectURL(selectedFile) : formData.img} className="w-full h-full object-cover" alt="Preview" />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-3 backdrop-blur-[2px]">
                      <label className="p-2 bg-white text-slate-800 rounded-lg cursor-pointer hover:bg-primary hover:text-white transition-all shadow-lg">
                        <Upload size={16} />
                        <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setFormData({ ...formData, img: '' });
                          setSelectedFile(null);
                        }}
                        className="p-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition-all shadow-lg"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center w-32 h-32 bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2rem] cursor-pointer hover:bg-primary/5 hover:border-primary/50 transition-all group">
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-8 h-8 bg-white rounded-xl shadow-sm flex items-center justify-center text-slate-400 mb-2 group-hover:scale-110 group-hover:text-primary transition-all">
                        <Plus size={16} />
                      </div>
                      <p className="text-[10px] font-bold text-slate-500">Upload</p>
                    </div>
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                  </label>
                )}
              </div>

              <button
                type="submit"
                disabled={isUploading}
                className="w-full bg-app-dark text-white py-4 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-primary transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isUploading ? <Loader2 className="animate-spin" size={20} /> : <Check size={20} />}
                {isUploading ? 'Saving...' : (editingMember ? 'Update Member' : 'Add Member')}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTeam;
