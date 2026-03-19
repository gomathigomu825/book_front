import { Book, Users, ClipboardList, AlertCircle, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const LibrarianDashboard = () => {
  const stats = [
    { label: 'Total Books', value: '1,240', change: '+12%', icon: Book, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Issued Books', value: '458', change: '+5%', icon: ClipboardList, color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: 'Overdue Books', value: '24', change: '-2%', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-100' },
    { label: 'Total Students', value: '890', change: '+18%', icon: Users, color: 'text-green-600', bg: 'bg-green-100' },
  ];

  return (
    <div className="space-y-8 animate-slide-up">
      <header>
        <h1 className="text-3xl font-bold text-secondary-900 italic">Library Oversight</h1>
        <p className="text-secondary-500 mt-1 italic">Manage inventory and monitor student transactions.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div 
            key={index}
            whileHover={{ y: -5 }}
            className="premium-card p-6"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`h-12 w-12 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center shadow-inner`}>
                <stat.icon size={24} />
              </div>
              <span className={`flex items-center gap-1 text-xs font-bold ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                <TrendingUp size={12} className={stat.change.startsWith('-') ? 'rotate-180' : ''} />
                {stat.change}
              </span>
            </div>
            <p className="text-xs font-bold text-secondary-400 uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-2xl font-bold text-secondary-900 mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-2 italic">
        {/* Recent Activity */}
        <section className="premium-card overflow-hidden">
          <div className="px-6 py-4 border-b border-secondary-100 flex justify-between items-center">
            <h2 className="text-lg font-bold text-secondary-900">Recent Transactions</h2>
            <button className="text-xs font-bold text-primary-600 hover:underline">View All</button>
          </div>
          <div className="divide-y divide-secondary-50">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-secondary-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-secondary-100 flex items-center justify-center text-secondary-500 font-bold text-xs uppercase">
                    JD
                  </div>
                  <div>
                    <p className="text-sm font-bold text-secondary-900">John Doe <span className="text-secondary-400 font-normal">issued</span> Clean Code</p>
                    <p className="text-xs text-secondary-400">2 hours ago</p>
                  </div>
                </div>
                <span className="text-xs font-bold px-2 py-1 bg-blue-50 text-blue-600 rounded-md">Issued</span>
              </div>
            ))}
          </div>
        </section>

        {/* Low Stock Alert */}
        <section className="premium-card overflow-hidden">
          <div className="px-6 py-4 border-b border-secondary-100 flex justify-between items-center bg-red-50/30">
            <h2 className="text-lg font-bold text-red-900">Low Stock Alerts</h2>
            <span className="px-2 py-1 bg-red-100 text-red-600 rounded-md text-[10px] font-bold uppercase tracking-wider">Urgent</span>
          </div>
          <div className="divide-y divide-secondary-50">
            {[
              { title: 'The Great Gatsby', left: 2 },
              { title: 'Introduction to Algorithms', left: 1 },
              { title: 'Clean Architecture', left: 0 },
            ].map((book, i) => (
              <div key={i} className="px-6 py-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-secondary-900">{book.title}</p>
                  <p className="text-xs text-secondary-400 italic">Technical Category</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-bold ${book.left === 0 ? 'text-red-600' : 'text-amber-600'}`}>
                    {book.left} left
                  </p>
                  <button className="text-[10px] font-bold text-primary-600 hover:underline uppercase tracking-widest">Order More</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default LibrarianDashboard;
