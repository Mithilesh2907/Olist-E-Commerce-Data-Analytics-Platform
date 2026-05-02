import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import CustomerInsights from './pages/CustomerInsights';
import ProductInsights from './pages/ProductInsights';
import DeliveryAnalytics from './pages/DeliveryAnalytics';
import Observability from './pages/Observability';

const App: React.FC = () => {
  return (
    <div className="app-layout">
      <Sidebar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/customers" element={<CustomerInsights />} />
        <Route path="/products" element={<ProductInsights />} />
        <Route path="/delivery" element={<DeliveryAnalytics />} />
        <Route path="/observability" element={<Observability />} />
      </Routes>
    </div>
  );
};

export default App;
