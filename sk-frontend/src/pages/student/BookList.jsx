import { useState, useMemo } from 'react';
import { BOOKS } from '../../api/mockData';
import { Search, Filter, Book, CheckCircle, XCircle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const BookList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [requestStatus, setRequestStatus] = useState({});

  const filteredBooks = useMemo(() => {
    return BOOKS.filter(book => {
      const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          book.author.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filter === 'all' || book.category.toLowerCase() === filter.toLowerCase();
      return matchesSearch && matchesFilter;
    });
  }, [searchTerm, filter]);

  const handleRequest = (bookId) => {
    setRequestStatus(prev => ({ ...prev, [bookId]: 'pending' }));
    // Simulate API call
    setTimeout(() => {
      setRequestStatus(prev => ({ ...prev, [bookId]: 'success' }));
      setTimeout(() => {
        setRequestStatus(prev => ({ ...prev, [bookId]: null }));
      }, 3000);
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900">Library Books</h1>
          <p className="text-secondary-500 mt-1">Search and discovery resources for your studies.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-secondary-400" />
            <input 
              type="text" 
              placeholder="Search title, author..." 
              className="input-field pl-10 py-2 w-full md:w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="relative">
            <select 
              className="btn-secondary py-2 pr-10 appearance-none inline-flex items-center"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="Technical">Technical</option>
              <option value="Fiction">Fiction</option>
            </select>
            <Filter className="absolute right-3 top-2.5 h-4 w-4 text-secondary-400 pointer-events-none" />
          </div>
        </div>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredBooks.map((book) => (
          <motion.div 
            layout
            key={book.id}
            className="premium-card overflow-hidden flex flex-col"
          >
            <div className="p-6 flex-grow">
              <div className="flex items-start justify-between mb-4">
                <div className="h-12 w-12 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center">
                  <Book size={24} />
                </div>
                <span className={`px-2 py-1 rounded-md text-[10px] uppercase font-bold tracking-wider ${
                  book.available > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {book.available > 0 ? `${book.available} Available` : 'Out of Stock'}
                </span>
              </div>
              <h3 className="text-lg font-bold text-secondary-900 line-clamp-1">{book.title}</h3>
              <p className="text-sm text-secondary-500 mb-4 italic">by {book.author}</p>
              
              <div className="space-y-2 mt-4">
                <div className="flex justify-between text-xs">
                  <span className="text-secondary-400">Edition</span>
                  <span className="font-medium text-secondary-700">{book.edition}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-secondary-400">Category</span>
                  <span className="font-medium text-secondary-700">{book.category}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-secondary-400">ISBN</span>
                  <span className="font-medium text-secondary-700">{book.isbn}</span>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-secondary-50 border-t border-secondary-100 mt-auto">
              <button 
                onClick={() => handleRequest(book.id)}
                disabled={book.available === 0 || requestStatus[book.id]}
                className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                  requestStatus[book.id] === 'success' 
                    ? 'bg-green-600 text-white' 
                    : book.available > 0 
                      ? 'bg-primary-600 text-white hover:bg-primary-700' 
                      : 'bg-secondary-200 text-secondary-400 cursor-not-allowed'
                }`}
              >
                {requestStatus[book.id] === 'pending' ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                ) : requestStatus[book.id] === 'success' ? (
                  <>
                    <CheckCircle size={16} /> Requested
                  </>
                ) : book.available > 0 ? (
                  'Request Borrow'
                ) : (
                  'Not Available'
                )}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-secondary-200">
          <div className="mx-auto h-16 w-16 text-secondary-200 mb-4">
            <Search size={64} />
          </div>
          <h3 className="text-xl font-bold text-secondary-900">No books found</h3>
          <p className="text-secondary-500 mt-1">Try adjusting your search or category filter.</p>
        </div>
      )}
    </div>
  );
};

export default BookList;
