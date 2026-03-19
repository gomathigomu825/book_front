import { useState } from 'react';
import { BOOKS, USERS } from '../../api/mockData';
import { Book, User, Calendar, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const IssueBook = () => {
  const [formData, setFormData] = useState({
    studentId: '',
    bookId: '',
    dueDate: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setFormData({ studentId: '', bookId: '', dueDate: '' });
      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-fade-in italic">
      <header>
        <h1 className="text-3xl font-bold text-secondary-900">Issue Book</h1>
        <p className="text-secondary-500 mt-1">Lend a book to a registered student.</p>
      </header>

      <div className="glass rounded-3xl p-8 shadow-xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <AnimatePresence>
            {success && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-3 p-4 bg-green-50 border border-green-100 rounded-2xl text-green-700 font-bold text-sm"
              >
                <CheckCircle size={20} /> Book issued successfully! Student will be notified.
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label className="label-text">Select Student</label>
            <div className="relative">
              <User className="absolute left-4 top-3.5 h-5 w-5 text-secondary-400" />
              <select 
                required
                className="input-field pl-12 appearance-none"
                value={formData.studentId}
                onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
              >
                <option value="">Choose a student...</option>
                {USERS.students.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.id})</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="label-text">Select Book</label>
            <div className="relative">
              <Book className="absolute left-4 top-3.5 h-5 w-5 text-secondary-400" />
              <select 
                required
                className="input-field pl-12 appearance-none"
                value={formData.bookId}
                onChange={(e) => setFormData({ ...formData, bookId: e.target.value })}
              >
                <option value="">Choose a book...</option>
                {BOOKS.filter(b => b.available > 0).map(b => (
                  <option key={b.id} value={b.id}>{b.title} ({b.available} available)</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="label-text">Due Date</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-3.5 h-5 w-5 text-secondary-400" />
              <input 
                type="date" 
                required
                className="input-field pl-12"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              />
            </div>
          </div>

          <div className="p-4 bg-primary-50 rounded-2xl border border-primary-100 italic">
            <h4 className="text-xs font-bold text-primary-900 uppercase tracking-widest flex items-center gap-2 mb-2">
              <AlertCircle size={14} /> Important Note
            </h4>
            <p className="text-xs text-primary-700 leading-relaxed">
              Standard borrowing period is 14 days. Ensure the student has no overdue items before issuing new materials.
            </p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
            ) : (
              <>
                Confirm Allotment <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default IssueBook;
