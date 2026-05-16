import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Tag,
  Settings,
  Image as ImageIcon,
  Users,
  LogOut,
  ChevronRight,
  Menu,
  X,
  Bell,
  Search,
  Globe,
  Mail,
  MessageSquare
} from 'lucide-react';
import { auth, db } from '../firebase';
import { signOut } from 'firebase/auth';
import { ref, onValue } from 'firebase/database';

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [pendingInquiries, setPendingInquiries] = useState(0);
  const [pendingReviews, setPendingReviews] = useState(0);
  const [avatarClicks, setAvatarClicks] = useState(0);
  const [showCredits, setShowCredits] = useState(false);
  const navigate = useNavigate();

  const handleAvatarClick = () => {
    const newClicks = avatarClicks + 1;
    if (newClicks >= 3) {
      setShowCredits(true);
      setAvatarClicks(0);
      setTimeout(() => setShowCredits(false), 8000);
    } else {
      setAvatarClicks(newClicks);
      // Reset clicks if not finished within 2 seconds
      setTimeout(() => setAvatarClicks(0), 2000);
    }
  };

  useEffect(() => {
    // Pending Inquiries
    const inquiriesRef = ref(db, 'enquiries');
    const unsubscribeInquiries = onValue(inquiriesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const pending = Object.values(data).filter(i => i.status === 'pending').length;
        setPendingInquiries(pending);
      } else {
        setPendingInquiries(0);
      }
    }, (error) => {
      console.error("Error loading inquiry notifications:", error);
    });

    // Pending Reviews
    const reviewsRef = ref(db, 'reviews');
    const unsubscribeReviews = onValue(reviewsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const pending = Object.values(data).filter(r => r.status === 'pending').length;
        setPendingReviews(pending);
      } else {
        setPendingReviews(0);
      }
    }, (error) => {
      console.error("Error loading review notifications:", error);
    });

    return () => {
      unsubscribeInquiries();
      unsubscribeReviews();
    };
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/admin/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const totalPending = pendingInquiries + pendingReviews;

  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: <Mail size={20} />, label: 'Inquiries', path: '/admin/inquiries', badge: pendingInquiries },
    { icon: <MessageSquare size={20} />, label: 'Reviews', path: '/admin/reviews', badge: pendingReviews },
    { icon: <Tag size={20} />, label: 'Offers', path: '/admin/offers' },
    { icon: <Settings size={20} />, label: 'Services', path: '/admin/services' },
    { icon: <ImageIcon size={20} />, label: 'Gallery', path: '/admin/gallery' },
    { icon: <Users size={20} />, label: 'Team', path: '/admin/team' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar Overlay (Mobile Only) */}
      {!isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[55] lg:hidden transition-opacity"
          onClick={() => setIsSidebarOpen(true)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed h-full z-[60] bg-white border-r border-slate-200 transition-all duration-300 flex flex-col
          ${isSidebarOpen 
            ? 'w-64 lg:w-64 -translate-x-full lg:translate-x-0' 
            : 'w-[280px] lg:w-20 translate-x-0'
          }
        `}
      >
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
              T
            </div>
            <span className="font-bold text-xl text-slate-800">TYRE Admin</span>
          </div>
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => {
                if (window.innerWidth < 1024) setIsSidebarOpen(true);
              }}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-3 rounded-xl transition-all group relative
                ${isActive
                  ? 'bg-primary text-white shadow-lg shadow-primary/20'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'}
              `}
            >
              <span className={`${(isSidebarOpen && window.innerWidth >= 1024) ? '' : 'lg:mx-auto'}`}>
                {item.icon}
                {(isSidebarOpen || window.innerWidth < 1024) && item.badge > 0 && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full lg:hidden"></span>
                )}
              </span>
              <span className={`font-medium flex-1 ${(!isSidebarOpen && window.innerWidth >= 1024) ? 'lg:hidden' : ''}`}>
                {item.label}
              </span>
              {(isSidebarOpen || window.innerWidth < 1024) && item.badge > 0 && (
                <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100 space-y-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className={`
              flex items-center gap-3 px-3 py-3 rounded-xl w-full text-primary hover:bg-primary hover:text-white transition-all
              ${(!isSidebarOpen || window.innerWidth < 1024) ? '' : 'lg:justify-center'}
            `}
          >
            <Globe size={20} />
            <span className={`font-medium ${(!isSidebarOpen && window.innerWidth >= 1024) ? 'lg:hidden' : ''}`}>Live Website</span>
          </a>
          <button
            onClick={handleLogout}
            className={`
              flex items-center gap-3 px-3 py-3 rounded-xl w-full text-red-500 hover:bg-red-50 transition-all
              ${(!isSidebarOpen || window.innerWidth < 1024) ? '' : 'lg:justify-center'}
            `}
          >
            <LogOut size={20} />
            <span className={`font-medium ${(!isSidebarOpen && window.innerWidth >= 1024) ? 'lg:hidden' : ''}`}>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 min-w-0 ${isSidebarOpen ? 'lg:ml-64' : 'lg:ml-20'}`}>
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 lg:hidden"
            >
              <Menu size={24} />
            </button>
            <div className="hidden md:flex items-center gap-4 bg-slate-100 px-4 py-2 rounded-xl w-64 lg:w-96">
              <Search size={18} className="text-slate-400" />
              <input
                type="text"
                placeholder="Search anything..."
                className="bg-transparent border-none outline-none text-sm w-full"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 lg:gap-6">
            <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-all">
              <Bell size={20} />
              {totalPending > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-[10px] font-black rounded-full border-2 border-white flex items-center justify-center -translate-y-1 translate-x-1 shadow-sm animate-pulse">
                  {totalPending}
                </span>
              )}
            </button>
            <div className="flex items-center gap-2 lg:gap-3 lg:pl-6 lg:border-l lg:border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-800">Admin</p>
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">Super Admin</p>
              </div>
              <div
                onClick={handleAvatarClick}
                className="w-10 h-10 bg-gradient-to-tr from-primary to-indigo-600 rounded-xl shadow-lg flex items-center justify-center text-white font-bold cursor-pointer hover:scale-105 active:scale-95 transition-all text-sm"
              >
                AD
              </div>
            </div>
          </div>
        </header>

        <div className="p-4 lg:p-8">
          <Outlet />
        </div>

        {/* Hidden Credits */}
        {showCredits && (
          <div className="fixed bottom-6 right-8 bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl animate-in slide-in-from-bottom duration-500 z-[100] flex items-center gap-3">
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-90">
              © 2026 Satish Tyres • Designed by Vaibhav Kolekar
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminLayout;
