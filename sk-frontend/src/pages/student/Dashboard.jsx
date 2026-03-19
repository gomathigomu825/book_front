import { useAuth } from '../../context/AuthContext';
import { BookOpen, Calendar, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const StudentDashboard = () => {
  const { user } = useAuth();

  const stats = [
    { label: 'Books Issued', value: '2', icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Due Soon', value: '1', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-100' },
    { label: 'Fines Due', value: '$10', icon: Calendar, color: 'text-red-600', bg: 'bg-red-100' },
  ];

  return (
    <div className="space-y-8 animate-slide-up">
      <header>
        <h1 className="text-3xl font-bold text-secondary-900">Hello, {user?.name}!</h1>
        <p className="text-secondary-500 mt-1">Welcome back to your library dashboard.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {stats.map((stat, index) => (
          <motion.div 
            key={index}
            whileHover={{ y: -5 }}
            className="premium-card p-6 flex items-center gap-4"
          >
            <div className={`h-14 w-14 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center shadow-inner`}>
              <stat.icon size={28} />
            </div>
            <div>
              <p className="text-sm font-medium text-secondary-500">{stat.label}</p>
              <h3 className="text-2xl font-bold text-secondary-900">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Quick Actions */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-secondary-900">Quick Actions</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link to="/student/books" className="premium-card p-6 hover:bg-primary-50 group">
              <h3 className="font-bold text-secondary-900 group-hover:text-primary-700 transition-colors">Browse Books</h3>
              <p className="text-sm text-secondary-500 mt-1">Discover new titles and technical resources.</p>
              <div className="mt-4 flex items-center gap-2 text-primary-600 font-semibold text-sm">
                Go to Books <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
            <Link to="/student/issues" className="premium-card p-6 hover:bg-primary-50 group">
              <h3 className="font-bold text-secondary-900 group-hover:text-primary-700 transition-colors">My Issues</h3>
              <p className="text-sm text-secondary-500 mt-1">Manage your currently borrowed books.</p>
              <div className="mt-4 flex items-center gap-2 text-primary-600 font-semibold text-sm">
                View Issues <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </section>

        {/* Notifications */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-secondary-900">Notifications</h2>
          <div className="space-y-4">
            <div className="flex gap-4 p-4 bg-amber-50 border border-amber-100 rounded-2xl">
              <div className="h-10 w-10 shrink-0 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center border border-amber-200">
                <Clock size={20} />
              </div>
              <div>
                <h4 className="font-bold text-amber-900 text-sm">Return Due Tomorrow</h4>
                <p className="text-xs text-amber-700 mt-0.5">'To Kill a Mockingbird' is due by Mar 16. Avoid late fines!</p>
              </div>
            </div>
            <div className="flex gap-4 p-4 bg-green-50 border border-green-100 rounded-2xl">
              <div className="h-10 w-10 shrink-0 rounded-full bg-green-100 text-green-600 flex items-center justify-center border border-green-200">
                <BookOpen size={20} />
              </div>
              <div>
                <h4 className="font-bold text-green-900 text-sm">Request Approved</h4>
                <p className="text-xs text-green-700 mt-0.5">Your request for 'Introduction to Algorithms' is ready.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default StudentDashboard;
