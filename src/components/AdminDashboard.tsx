import React from 'react';
import { useAuthStore } from '../store/authStore';
import { useCartState } from '../store/CartContext';
import { useNavigate } from 'react-router-dom';
import { DataTable, Column } from './DataTable';

interface AdminCartItemRow {
  id: string;
  name: string;
  priceStr: string;
  quantity: number;
  total: string;
}

export function AdminDashboard() {
  const { user, logout } = useAuthStore();
  const { items, totalPrice } = useCartState();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const totalItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  // Map CartItems to AdminCartItemRow to use generic DataTable
  const tableRows: AdminCartItemRow[] = items.map((item) => ({
    id: item.id,
    name: item.name,
    priceStr: `$${item.price.toFixed(2)}`,
    quantity: item.quantity,
    total: `$${(item.price * item.quantity).toFixed(2)}`,
  }));

  const tableColumns: Column<AdminCartItemRow>[] = [
    { accessor: 'id', header: 'Product ID' },
    { accessor: 'name', header: 'Product Name' },
    { accessor: 'priceStr', header: 'Price' },
    { accessor: 'quantity', header: 'Quantity' },
    { accessor: 'total', header: 'Total' },
  ];

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Control Center</h1>
        <div className="admin-user-info">
          <span>Welcome, <strong>{user?.username}</strong> (Administrator)</span>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="admin-stats-grid">
        <div className="stat-card">
          <h3>Total Cart Revenue</h3>
          <p className="stat-value">${totalPrice.toFixed(2)}</p>
        </div>
        <div className="stat-card">
          <h3>Items in User Cart</h3>
          <p className="stat-value">{totalItemsCount}</p>
        </div>
        <div className="stat-card">
          <h3>Unique Products in Cart</h3>
          <p className="stat-value">{items.length}</p>
        </div>
        <div className="stat-card">
          <h3>System Status</h3>
          <p className="stat-value active">ONLINE</p>
        </div>
      </div>

      <div className="admin-section">
        <h2>Active Cart Monitoring</h2>
        {items.length === 0 ? (
          <p className="no-active-items">No items currently in the user's cart.</p>
        ) : (
          <DataTable rows={tableRows} columns={tableColumns} />
        )}
      </div>
    </div>
  );
}
