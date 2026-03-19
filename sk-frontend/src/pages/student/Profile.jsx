import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, Building, Shield, Save, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Profile = ({ role }) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    department: user?.department || '',
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }, 1200);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
      <header>
        <h1 className="text-3xl font-bold text-secondary-900">Your Profile</h1>
        <p className="text-secondary-500 mt-1">Manage your account information and preferences.</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="premium-card p-8 text-center sticky top-24">
            <div className="mx-auto h-24 w-24 rounded-3xl bg-primary-100 flex items-center justify-center text-primary-600 mb-4 shadow-lg shadow-primary-500/10">
              <User size={48} />
            </div>
            <h2 className="text-xl font-bold text-secondary-900">{user?.name}</h2>
            <p className="text-sm text-secondary-500 capitalize">{user?.role}</p>
            <div className="mt-6 pt-6 border-t border-secondary-100">
              <p className="text-xs text-secondary-400 uppercase tracking-widest font-bold mb-2">Member Since</p>
              <p className="text-sm font-semibold text-secondary-700 italic">January 2026</p>
            </div>
          </div>
        </div>

        {/* Edit Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass rounded-3xl p-8 shadow-sm">
            <h3 className="text-lg font-bold text-secondary-900 mb-6 flex items-center gap-2">
              <Shield size={20} className="text-primary-600" />
              Account Details
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4 italic">
              <div>
                <label className="label-text">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-3.5 h-5 w-5 text-secondary-400" />
                  <input
                    type="text"
                    className="input-field pl-12"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="label-text">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 h-5 w-5 text-secondary-400" />
                  <input
                    type="email"
                    className="input-field pl-12"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              {role === 'student' && (
                <div>
                  <label className="label-text">Department</label>
                  <div className="relative">
                    <Building className="absolute left-4 top-3.5 h-5 w-5 text-secondary-400" />
                    <input
                      type="text"
                      className="input-field pl-12"
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    />
                  </div>
                </div>
              )}

              <div className="pt-4 flex items-center gap-4">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="btn-primary flex items-center gap-2"
                >
                  {isSaving ? (
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                  ) : (
                    <>
                      <Save size={18} /> Update Profile
                    </>
                  )}
                </button>
                
                <AnimatePresence>
                  {saved && (
                    <motion.span 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-green-600 font-bold text-sm flex items-center gap-1.5"
                    >
                      <CheckCircle size={18} /> Changes saved successfully!
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>

          <div className="premium-card p-6 border-red-100 bg-red-50/50">
            <h4 className="text-sm font-bold text-red-900 mb-2 italic">Danger Zone</h4>
            <p className="text-xs text-red-700 italic mb-4">Once you delete your account, there is no going back. Please be certain.</p>
            <button className="text-xs font-bold text-red-600 hover:text-red-700 underline">Delete my account</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
