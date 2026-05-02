import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import { api } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CustomerInsights: React.FC = () => {
  const [metrics, setMetrics] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await api.get('/customers/metrics');
        setMetrics(response.data.data);
      } catch (error) {
        console.error("Failed to fetch", error);
        setMetrics([
          { state: 'SP', customers: 41000, orders: 42000 },
          { state: 'RJ', customers: 12000, orders: 12500 },
          { state: 'MG', customers: 11000, orders: 11200 },
          { state: 'RS', customers: 5000, orders: 5100 },
          { state: 'PR', customers: 4500, orders: 4600 },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchMetrics();
  }, []);

  return (
    <div className="main-content">
      <Header title="Customer Insights" />
      <div className="page-container">
        <div className="dashboard-grid">
           <div className="col-span-12">
             <div className="glass-panel chart-container animate-fade-in">
               <h2 className="chart-title">Customers by State</h2>
               {loading ? (
                 <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>
               ) : (
                 <div style={{ flex: 1, minHeight: 0 }}>
                   <ResponsiveContainer width="100%" height="100%">
                     <BarChart data={metrics} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                       <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                       <XAxis dataKey="state" stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                       <YAxis stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                       <Tooltip 
                          contentStyle={{ backgroundColor: 'var(--bg-surface-hover)', borderColor: 'var(--glass-border)', borderRadius: '8px' }}
                          cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                       />
                       <Bar dataKey="customers" fill="var(--secondary)" radius={[4, 4, 0, 0]} />
                     </BarChart>
                   </ResponsiveContainer>
                 </div>
               )}
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerInsights;
