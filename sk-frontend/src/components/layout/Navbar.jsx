import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogOut, Book, User, Bell, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = {
    student: [
      { name: 'Dashboard', path: '/student' },
      { name: 'Books', path: '/student/books' },
      { name: 'My Issues', path: '/student/issues' },
    ],
    librarian: [
      { name: 'Dashboard', path: '/librarian' },
      { name: 'Manage Books', path: '/librarian/books' },
      { name: 'Issue Book', path: '/librarian/issue' },
      { name: 'All Issues', path: '/librarian/all-issues' },
    ],
    admin: [
      { name: 'Dashboard', path: '/admin' },
      { name: 'Students', path: '/admin/students' },
      { name: 'Librarians', path: '/admin/librarians' },
      { name: 'Books', path: '/admin/books' },
    ],
  };

  const currentLinks = user ? navLinks[user.role] : [];

  return (
    <nav className="glass sticky top-0 z-50 px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white shadow-lg shadow-primary-500/30">
            <Book size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight text-secondary-900">Book<span className="text-primary-600">Bank</span></span>
        </div>

        {/* Desktop Links */}
        <div className="hidden items-center gap-8 md:flex">
          {currentLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className="text-sm font-medium text-secondary-600 transition-colors hover:text-primary-600"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          {user && (
            <>
              <button className="relative rounded-full p-2 text-secondary-500 transition-colors hover:bg-secondary-100">
                <Bell size={20} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"></span>
              </button>
              <div className="h-6 w-px bg-secondary-200"></div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-semibold text-secondary-900">{user.name}</p>
                  <p className="text-xs text-secondary-500 capitalize">{user.role}</p>
                </div>
                <Link to={`/${user.role}/profile`} className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary-100 text-secondary-600 hover:bg-secondary-200 transition-colors">
                  <User size={20} />
                </Link>
                <button 
                  onClick={handleLogout}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-secondary-400 hover:bg-red-50 hover:text-red-600 transition-all"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-secondary-600"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Links */}
      {isMenuOpen && (
        <div className="mt-4 flex flex-col gap-2 md:hidden">
          {currentLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className="rounded-lg px-4 py-2.5 text-secondary-600 hover:bg-primary-50 hover:text-primary-600 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="my-2 h-px bg-secondary-100"></div>
          <Link to={`/${user?.role}/profile`} className="px-4 py-2.5 text-secondary-600" onClick={() => setIsMenuOpen(false)}>Profile</Link>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2.5 text-red-600"
          >
            <LogOut size={20} /> Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
