import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, ShoppingBag, Truck, Activity } from 'lucide-react';

const Sidebar: React.FC = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Activity size={28} />
        Olist BI
      </div>
      <nav className="nav-links">
        <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={20} />
          <span>Overview</span>
        </NavLink>
        <NavLink to="/customers" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Users size={20} />
          <span>Customers</span>
        </NavLink>
        <NavLink to="/products" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <ShoppingBag size={20} />
          <span>Products</span>
        </NavLink>
        <NavLink to="/delivery" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Truck size={20} />
          <span>Delivery</span>
        </NavLink>
        <NavLink to="/observability" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Activity size={20} />
          <span>Observability</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
