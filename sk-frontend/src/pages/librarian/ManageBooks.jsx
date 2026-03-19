import { useState } from 'react';
import { BOOKS } from '../../api/mockData';
import { Plus, Edit2, Trash2, Search, Filter, X, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ManageBooks = () => {
  const [books, setBooks] = useState(BOOKS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBooks = books.filter(b => 
    b.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    b.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      setBooks(books.filter(b => b.id !== id));
    }
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingBook(null);
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const bookData = {
      title: formData.get('title'),
      author: formData.get('author'),
      publisher: formData.get('publisher'),
      edition: formData.get('edition'),
      quantity: parseInt(formData.get('quantity')),
      category: formData.get('category'),
      isbn: formData.get('isbn'),
    };

    if (editingBook) {
      setBooks(books.map(b => b.id === editingBook.id ? { ...b, ...bookData } : b));
    } else {
      setBooks([...books, { ...bookData, id: Math.max(...books.map(b => b.id)) + 1, available: bookData.quantity }]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in italic">
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900">Manage Inventory</h1>
          <p className="text-secondary-500 mt-1">Catalog management and inventory tracking.</p>
        </div>
        <button 
          onClick={handleAdd}
          className="btn-primary flex items-center justify-center gap-2"
        >
          <Plus size={20} /> Add New Book
        </button>
      </header>

      <div className="flex gap-3 mb-6">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-secondary-400" />
          <input 
            type="text" 
            placeholder="Search catalog..." 
            className="input-field pl-10 py-2 w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="premium-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-secondary-50 text-secondary-500 text-xs uppercase tracking-widest font-bold">
              <tr>
                <th className="px-6 py-4">Title & Author</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Quantity</th>
                <th className="px-6 py-4">Available</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-100">
              {filteredBooks.map((book) => (
                <tr key={book.id} className="hover:bg-secondary-50/50 transition-colors">
                  <td className="px-6 py-5">
                    <div>
                      <p className="font-bold text-secondary-900">{book.title}</p>
                      <p className="text-xs text-secondary-400">{book.author}</p>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-sm text-secondary-600">{book.category}</span>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-sm font-semibold text-secondary-700">{book.quantity}</span>
                  </td>
                  <td className="px-6 py-5 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${book.available > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {book.available}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => handleEdit(book)}
                        className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(book.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-secondary-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl p-8 w-full max-w-2xl shadow-2xl relative"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute right-6 top-6 p-2 text-secondary-400 hover:text-secondary-600 transition-colors"
              >
                <X size={24} />
              </button>

              <h2 className="text-2xl font-bold text-secondary-900 mb-6">
                {editingBook ? 'Edit Book' : 'Add New Book'}
              </h2>

              <form onSubmit={handleSave} className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="label-text">Title</label>
                  <input name="title" required defaultValue={editingBook?.title} className="input-field" />
                </div>
                <div>
                  <label className="label-text">Author</label>
                  <input name="author" required defaultValue={editingBook?.author} className="input-field" />
                </div>
                <div>
                  <label className="label-text">ISBN</label>
                  <input name="isbn" required defaultValue={editingBook?.isbn} className="input-field" />
                </div>
                <div>
                  <label className="label-text">Publisher</label>
                  <input name="publisher" required defaultValue={editingBook?.publisher} className="input-field" />
                </div>
                <div>
                  <label className="label-text">Edition</label>
                  <input name="edition" required defaultValue={editingBook?.edition} className="input-field" />
                </div>
                <div>
                  <label className="label-text">Category</label>
                  <select name="category" required defaultValue={editingBook?.category} className="input-field appearance-none">
                    <option value="Technical">Technical</option>
                    <option value="Fiction">Fiction</option>
                    <option value="Dystopian">Dystopian</option>
                  </select>
                </div>
                <div>
                  <label className="label-text">Total Quantity</label>
                  <input name="quantity" type="number" required defaultValue={editingBook?.quantity} className="input-field" />
                </div>

                <div className="col-span-2 pt-6 flex gap-4">
                  <button type="submit" className="btn-primary flex-grow flex items-center justify-center gap-2">
                    <Save size={18} /> Save Book Details
                  </button>
                  <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ManageBooks;
