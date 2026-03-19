import { Shield, Users, Book, BarChart3, Settings, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
  const adminStats = [
    { label: 'Active Students', value: '842', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-100' },
    { label: 'Librarians', value: '12', icon: Shield, iconColor: 'text-amber-600', bg: 'bg-amber-100' },
    { label: 'Inventory Value', value: '$45,200', icon: BarChart3, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { label: 'System Health', value: 'Optimal', icon: Settings, color: 'text-rose-600', bg: 'bg-rose-100' },
  ];

  return (
    <div className="space-y-8 animate-slide-up italic">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900">System Administration</h1>
          <p className="text-secondary-500 mt-1">Global oversight and user management.</p>
        </div>
        <div className="bg-primary-50 px-4 py-2 rounded-xl text-primary-700 font-bold text-sm border border-primary-100">
          Root Access Enabled
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {adminStats.map((stat, index) => (
          <motion.div 
            key={index}
            whileHover={{ y: -5, scale: 1.02 }}
            className="premium-card p-6"
          >
            <div className={`h-12 w-12 rounded-xl ${stat.bg} ${stat.color || stat.iconColor} flex items-center justify-center mb-4`}>
              <stat.icon size={24} />
            </div>
            <p className="text-xs font-bold text-secondary-400 uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-2xl font-bold text-secondary-900 mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* User Management Quick Links */}
        <section className="lg:col-span-1 space-y-4">
          <h2 className="text-xl font-bold text-secondary-900">User Management</h2>
          <div className="space-y-3">
            <button className="w-full premium-card p-4 flex items-center justify-between hover:bg-secondary-50 group">
              <span className="font-bold text-secondary-700">Manage Students</span>
              <ExternalLink size={16} className="text-secondary-300 group-hover:text-primary-600" />
            </button>
            <button className="w-full premium-card p-4 flex items-center justify-between hover:bg-secondary-50 group">
              <span className="font-bold text-secondary-700">Manage Librarians</span>
              <ExternalLink size={16} className="text-secondary-300 group-hover:text-primary-600" />
            </button>
            <button className="w-full premium-card p-4 flex items-center justify-between hover:bg-secondary-50 group">
              <span className="font-bold text-secondary-700">Approve Registrations</span>
              <div className="h-5 w-5 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold">5</div>
            </button>
          </div>
        </section>

        {/* System Logs */}
        <section className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-bold text-secondary-900">System Logs</h2>
          <div className="premium-card overflow-hidden">
            <div className="bg-secondary-900 p-4 font-mono text-xs text-secondary-400 space-y-2">
              <p><span className="text-green-500">[2026-03-17 13:14:02]</span> AUTH_SUCCESS: user 'admin' logged in from 192.168.1.1</p>
              <p><span className="text-indigo-400">[2026-03-17 12:45:55]</span> DB_BACKUP: Completed successfully. Size: 245MB</p>
              <p><span className="text-amber-500">[2026-03-17 11:20:10]</span> API_WARNING: Late response from /api/books (1.2s)</p>
              <p><span className="text-green-500">[2026-03-17 10:05:33]</span> USER_REG: New student 'S104' registered.</p>
              <p><span className="text-blue-400">[2026-03-17 09:30:15]</span> SYSTEM_INFO: Crontab task 'calculate_fines' executed.</p>
            </div>
            <div className="p-4 border-t border-secondary-100 flex justify-between items-center italic">
              <span className="text-xs text-secondary-400 font-bold uppercase tracking-widest">Real-time Stream</span>
              <button className="text-xs text-primary-600 font-bold hover:underline">Download full logs</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;
