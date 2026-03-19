import { useState } from 'react';
import { USERS } from '../../api/mockData';
import { Plus, Edit2, Trash2, Search, UserPlus, Mail, Shield, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ManageUsers = ({ roleToManage }) => {
  const [users, setUsers] = useState(USERS[roleToManage]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (u.id && u.id.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleDelete = (id) => {
    if (window.confirm(`Are you sure you want to delete this ${roleToManage.slice(0, -1)}?`)) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const userData = {
      name: formData.get('name'),
      email: formData.get('email'),
      department: roleToManage === 'students' ? formData.get('department') : undefined,
      username: formData.get('username'),
    };

    if (editingUser) {
      setUsers(users.map(u => u.id === editingUser.id ? { ...u, ...userData } : u));
    } else {
      const newId = (roleToManage === 'students' ? 'S' : 'L') + (Math.floor(Math.random() * 900) + 100);
      setUsers([...users, { ...userData, id: newId, role: roleToManage.slice(0, -1) }]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in italic">
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900 capitalize">Manage {roleToManage}</h1>
          <p className="text-secondary-500 mt-1">Add, edit, or remove {roleToManage} from the system.</p>
        </div>
        <button 
          onClick={handleAdd}
          className="btn-primary flex items-center justify-center gap-2"
        >
          <UserPlus size={20} /> Add New {roleToManage.slice(0, -1)}
        </button>
      </header>

      <div className="relative">
        <Search className="absolute left-3 top-2.5 h-5 w-5 text-secondary-400" />
        <input 
          type="text" 
          placeholder={`Search ${roleToManage}...`} 
          className="input-field pl-10 py-2 w-full"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="premium-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-secondary-50 text-secondary-500 text-xs uppercase tracking-widest font-bold">
              <tr>
                <th className="px-6 py-4">Name & ID</th>
                <th className="px-6 py-4">Contact</th>
                {roleToManage === 'students' && <th className="px-6 py-4">Department</th>}
                <th className="px-6 py-4">Username</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-100">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-secondary-50/50 transition-colors">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-secondary-100 flex items-center justify-center text-secondary-500">
                        <User size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-secondary-900">{user.name}</p>
                        <p className="text-xs text-secondary-400">{user.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2 text-sm text-secondary-600">
                      <Mail size={14} className="text-secondary-400" />
                      {user.email}
                    </div>
                  </td>
                  {roleToManage === 'students' && (
                    <td className="px-6 py-5">
                      <span className="text-sm font-medium text-secondary-700">{user.department}</span>
                    </td>
                  )}
                  <td className="px-6 py-5">
                    <span className="text-xs font-mono bg-secondary-100 px-2 py-1 rounded text-secondary-600">
                      @{user.username}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => handleEdit(user)}
                        className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(user.id)}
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

      {/* User Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-secondary-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl relative"
            >
              <h2 className="text-2xl font-bold text-secondary-900 mb-6">
                {editingUser ? 'Edit' : 'Add New'} {roleToManage.slice(0, -1)}
              </h2>

              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="label-text">Full Name</label>
                  <input name="name" required defaultValue={editingUser?.name} className="input-field" />
                </div>
                <div>
                  <label className="label-text">Email</label>
                  <input name="email" type="email" required defaultValue={editingUser?.email} className="input-field" />
                </div>
                <div>
                  <label className="label-text">Username</label>
                  <input name="username" required defaultValue={editingUser?.username} className="input-field" />
                </div>
                {roleToManage === 'students' && (
                  <div>
                    <label className="label-text">Department</label>
                    <select name="department" required defaultValue={editingUser?.department} className="input-field appearance-none">
                      <option value="Computer Science">Computer Science</option>
                      <option value="Information Technology">Information Technology</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Mechanical">Mechanical</option>
                    </select>
                  </div>
                )}

                <div className="pt-6 flex gap-4">
                  <button type="submit" className="btn-primary flex-grow">
                    {editingUser ? 'Update' : 'Create'} Account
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

export default ManageUsers;
