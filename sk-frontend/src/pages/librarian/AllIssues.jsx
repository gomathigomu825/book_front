import { useState } from 'react';
import { ISSUES, BOOKS, USERS } from '../../api/mockData';
import { Search, Filter, RotateCcw, CheckCircle, Clock } from 'lucide-react';

const AllIssues = () => {
  const [issues, setIssues] = useState(ISSUES.map(i => ({
    ...i,
    book: BOOKS.find(b => b.id === i.bookId),
    student: USERS.students.find(s => s.id === i.studentId)
  })));
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredIssues = issues.filter(i => {
    const matchesSearch = i.student?.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          i.book?.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || i.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleReturn = (id) => {
    // Simulate return
    setIssues(issues.map(i => i.id === id ? { ...i, status: 'returned', returnDate: new Date().toISOString().split('T')[0] } : i));
  };

  return (
    <div className="space-y-6 animate-fade-in italic">
      <header>
        <h1 className="text-3xl font-bold text-secondary-900">Issue Transactions</h1>
        <p className="text-secondary-500 mt-1">Full history of all book movements.</p>
      </header>

      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-secondary-400" />
          <input 
            type="text" 
            placeholder="Search by student or book..." 
            className="input-field pl-10 py-2 w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-3">
          <select 
            className="btn-secondary py-2 pr-10 appearance-none inline-flex items-center"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="issued">Issued</option>
            <option value="returned">Returned</option>
          </select>
        </div>
      </div>

      <div className="premium-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-secondary-50 text-secondary-500 text-xs uppercase tracking-widest font-bold">
              <tr>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Book</th>
                <th className="px-6 py-4">Dates</th>
                <th className="px-6 py-4">Status & Fine</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-100">
              {filteredIssues.map((issue) => (
                <tr key={issue.id} className="hover:bg-secondary-50/50 transition-colors">
                  <td className="px-6 py-5">
                    <div>
                      <p className="font-bold text-secondary-900">{issue.student?.name}</p>
                      <p className="text-xs text-secondary-400">{issue.studentId}</p>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-sm font-semibold text-secondary-700">{issue.book?.title}</p>
                  </td>
                  <td className="px-6 py-5">
                    <div className="text-xs space-y-1">
                      <p><span className="text-secondary-400">Issue:</span> <span className="text-secondary-800">{issue.issueDate}</span></p>
                      <p><span className="text-secondary-400">Due:</span> <span className="text-secondary-800">{issue.dueDate}</span></p>
                      {issue.returnDate && <p><span className="text-secondary-400">Returned:</span> <span className="text-green-600 font-bold">{issue.returnDate}</span></p>}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col gap-2">
                      <span className={`w-fit px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                        issue.status === 'returned' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {issue.status}
                      </span>
                      {issue.fine > 0 && <span className="text-xs font-bold text-red-600 italic">Fine: ${issue.fine}</span>}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    {issue.status === 'issued' && (
                      <button 
                        onClick={() => handleReturn(issue.id)}
                        className="btn-secondary py-1.5 px-3 text-xs flex items-center gap-1.5 ml-auto"
                      >
                        <RotateCcw size={14} /> Process Return
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AllIssues;
