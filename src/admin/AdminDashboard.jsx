import React from 'react';
import {
  Users,
  Tag,
  Image as ImageIcon,
  Settings,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Mail,
  MessageSquare
} from 'lucide-react';
import { db } from '../firebase';
import { ref, onValue } from 'firebase/database';

const StatCard = ({ title, value, icon, trend, trendValue, color }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300">
    <div className="flex items-start justify-between mb-4">
      <div className={`p-3 rounded-2xl ${color} bg-opacity-10 text-${color.split('-')[1]}-600`}>
        {icon}
      </div>
      <div className={`flex items-center gap-1 text-xs font-bold ${trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
        {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {trendValue}
      </div>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
  </div>
);

const AdminDashboard = () => {
  const [counts, setCounts] = React.useState({
    offers: 0,
    images: 0,
      services: 0,
    inquiries: 0
  });
  const [activities, setActivities] = React.useState([]);

  const timeAgo = (timestamp) => {
    if (!timestamp) return 'Just now';
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " mins ago";
    return "just now";
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'offer': return <Tag size={16} />;
      case 'image': return <ImageIcon size={16} />;
      case 'service': return <Settings size={16} />;
      case 'user': return <Users size={16} />;
      case 'review': return <MessageSquare size={16} />;
      case 'inquiry': return <Mail size={16} />;
      default: return <Clock size={16} />;
    }
  };

  React.useEffect(() => {
    // Fetch inquiries count
    const inquiriesRef = ref(db, 'enquiries');
    const unsubscribeInquiries = onValue(inquiriesRef, (snapshot) => {
      const data = snapshot.val();
      setCounts(prev => ({ ...prev, inquiries: data ? Object.keys(data).length : 0 }));
    }, (error) => console.error("Error loading dashboard inquiries:", error));

    // Fetch gallery count
    const galleryRef = ref(db, 'gallery');
    const unsubscribeGallery = onValue(galleryRef, (snapshot) => {
      const data = snapshot.val();
      setCounts(prev => ({ ...prev, images: data ? Object.keys(data).length : 0 }));
    }, (error) => console.error("Error loading dashboard gallery:", error));

    // Fetch services count
    const servicesRef = ref(db, 'services');
    const unsubscribeServices = onValue(servicesRef, (snapshot) => {
      const data = snapshot.val();
      setCounts(prev => ({ ...prev, services: data ? Object.keys(data).length : 0 }));
    }, (error) => console.error("Error loading dashboard services:", error));

    // Fetch offers count
    const offersRef = ref(db, 'offers');
    const unsubscribeOffers = onValue(offersRef, (snapshot) => {
      const data = snapshot.val();
      setCounts(prev => ({ ...prev, offers: data ? Object.keys(data).length : 0 }));
    }, (error) => console.error("Error loading dashboard offers:", error));

    // Fetch recent activity
    const activityRef = ref(db, 'recentActivity');
    const unsubscribeActivity = onValue(activityRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const list = Object.entries(data)
          .map(([id, value]) => ({ id, ...value }))
          .sort((a, b) => b.timestamp - a.timestamp)
          .slice(0, 5); // Show last 5
        setActivities(list);
      }
    }, (error) => console.error("Error loading dashboard activity:", error));

    return () => {
      unsubscribeInquiries();
      unsubscribeGallery();
      unsubscribeServices();
      unsubscribeOffers();
      unsubscribeActivity();
    };
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-slate-800">Dashboard Overview</h1>
        <p className="text-slate-500">Welcome back, here's what's happening with your project.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Offers"
          value={counts.offers}
          icon={<Tag size={24} />}
          trend="up"
          trendValue="+2.5%"
          color="bg-blue-500"
        />
        <StatCard
          title="Gallery Images"
          value={counts.images}
          icon={<ImageIcon size={24} />}
          trend="up"
          trendValue="+12%"
          color="bg-purple-500"
        />
        <StatCard
          title="Total Services"
          value={counts.services}
          icon={<Settings size={24} />}
          trend="down"
          trendValue="-1.2%"
          color="bg-amber-500"
        />
        <StatCard
          title="Booking Inquiries"
          value={counts.inquiries}
          icon={<Mail size={24} />}
          trend="up"
          trendValue="New"
          color="bg-emerald-500"
        />
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-bold text-slate-800">Recent Activity</h2>
            <button className="text-primary text-sm font-bold hover:underline">View All</button>
          </div>
          <div className="space-y-6">
            {activities.length > 0 ? (
              activities.map((item) => (
                <div key={item.id} className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-all">
                    {getActivityIcon(item.type)}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-800">{item.action}</p>
                    <p className="text-xs text-slate-500">{item.detail}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Clock size={12} />
                    {timeAgo(item.timestamp)}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-slate-400">
                <Clock className="mx-auto mb-2 opacity-20" size={32} />
                <p className="text-sm font-bold">No Recent Activity</p>
                <p className="text-xs">Your actions will appear here once you make changes.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
