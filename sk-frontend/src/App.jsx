import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import MainLayout from './components/layout/MainLayout';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Student Pages
import StudentDashboard from './pages/student/Dashboard';
import BookList from './pages/student/BookList';
import MyIssues from './pages/student/MyIssues';
import Profile from './pages/student/Profile';

// Librarian Pages
import LibrarianDashboard from './pages/librarian/Dashboard';
import ManageBooks from './pages/librarian/ManageBooks';
import IssueBook from './pages/librarian/IssueBook';
import AllIssues from './pages/librarian/AllIssues';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import ManageUsers from './pages/admin/ManageUsers';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Student Routes */}
          <Route path="/student" element={
            <ProtectedRoute allowedRoles={['student']}>
              <MainLayout />
            </ProtectedRoute>
          }>
            <Route index element={<StudentDashboard />} />
            <Route path="books" element={<BookList />} />
            <Route path="issues" element={<MyIssues />} />
            <Route path="profile" element={<Profile role="student" />} />
          </Route>

          {/* Librarian Routes */}
          <Route path="/librarian" element={
            <ProtectedRoute allowedRoles={['librarian']}>
              <MainLayout />
            </ProtectedRoute>
          }>
            <Route index element={<LibrarianDashboard />} />
            <Route path="books" element={<ManageBooks />} />
            <Route path="issue" element={<IssueBook />} />
            <Route path="all-issues" element={<AllIssues />} />
            <Route path="profile" element={<Profile role="librarian" />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <MainLayout />
            </ProtectedRoute>
          }>
            <Route index element={<AdminDashboard />} />
            <Route path="students" element={<ManageUsers roleToManage="students" />} />
            <Route path="librarians" element={<ManageUsers roleToManage="librarians" />} />
            <Route path="books" element={<ManageBooks />} />
            <Route path="profile" element={<Profile role="admin" />} />
          </Route>

          {/* Default Redirect */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
