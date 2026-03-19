import { ISSUES, BOOKS } from '../../api/mockData';
import { useAuth } from '../../context/AuthContext';
import { Clock, CheckCircle, AlertCircle, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const MyIssues = () => {
  const { user } = useAuth();
  
  // Get issues for current student and join with book data
  const studentIssues = ISSUES
    .filter(issue => issue.studentId === user?.id)
    .map(issue => ({
      ...issue,
      book: BOOKS.find(b => b.id === issue.bookId)
    }));

  return (
    <div className="space-y-6 animate-fade-in">
      <header>
        <h1 className="text-3xl font-bold text-secondary-900">My Issued Books</h1>
        <p className="text-secondary-500 mt-1">Track your borrowed books and return dates.</p>
      </header>

      <div className="premium-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-secondary-50 text-secondary-500 text-xs uppercase tracking-wider font-bold">
                <th className="px-6 py-4">Book Title</th>
                <th className="px-6 py-4">Issue Date</th>
                <th className="px-6 py-4">Due Date</th>
                <th className="px-6 py-4">Fine</th>
                <th className="px-6 py-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-100 italic">
              {studentIssues.map((issue) => (
                <tr key={issue.id} className="hover:bg-secondary-50/50 transition-colors">
                  <td className="px-6 py-5">
                    <div>
                      <p className="font-bold text-secondary-900">{issue.book?.title}</p>
                      <p className="text-xs text-secondary-400">ISBN: {issue.book?.isbn}</p>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-sm text-secondary-600">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-secondary-400" />
                      {issue.issueDate}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-sm">
                    <span className={issue.status === 'issued' && new Date(issue.dueDate) < new Date() ? 'text-red-600 font-bold' : 'text-secondary-600'}>
                      {issue.dueDate}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-sm font-semibold text-red-600">
                    {issue.fine > 0 ? `$${issue.fine}` : '-'}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex justify-center">
                      <span className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                        issue.status === 'returned' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-primary-100 text-primary-700'
                      }`}>
                        {issue.status === 'returned' ? (
                          <>
                            <CheckCircle size={14} /> Returned
                          </>
                        ) : (
                          <>
                            <Clock size={14} /> Issued
                          </>
                        )}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {studentIssues.length === 0 && (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-secondary-200">
          <p className="text-secondary-500">You haven't issued any books yet.</p>
        </div>
      )}
    </div>
  );
};

export default MyIssues;
