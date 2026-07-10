import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { ProductCatalog } from './components/ProductCatalog';
import { CartDrawer } from './components/CartDrawer';
import { CartIcon } from './components/CartIcon';
import { LoginPage } from './components/LoginPage';
import { AdminDashboard } from './components/AdminDashboard';
import { ProtectedRoute } from './components/ProtectedRoute';
import { useAuthStore } from './store/authStore';

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { isAuthenticated, logout, user } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleCartOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
    setIsCartOpen(true);
  };

  const handleCartClose = (e: React.MouseEvent<HTMLButtonElement | HTMLDivElement>) => {
    setIsCartOpen(false);
  };

  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="header-container">
          <Link to="/" className="app-logo">
            <span className="logo-icon">🚀</span>
            <span className="logo-text">Orion Academy</span>
          </Link>
          
          <nav className="app-navigation">
            <Link to="/" className="nav-link">Courses</Link>
            <Link to="/admin" className="nav-link">Admin Portal</Link>
            
            <div className="nav-auth-section">
              {isAuthenticated ? (
                <div className="user-profile-menu">
                  <span className="user-name-badge">{user?.username}</span>
                  <button onClick={handleLogout} className="header-logout-btn">Logout</button>
                </div>
              ) : (
                <Link to="/login" className="login-nav-btn">Admin Login</Link>
              )}
            </div>

            <CartIcon onClick={handleCartOpen} />
          </nav>
        </div>
      </header>

      <main className="app-main-content">
        <Routes>
          <Route path="/" element={<ProductCatalog />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} Orion Academy. All rights reserved.</p>
      </footer>

      <CartDrawer isOpen={isCartOpen} onClose={handleCartClose} />
    </div>
  );
}
