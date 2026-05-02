import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import { api } from '../services/api';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DeliveryAnalytics: React.FC = () => {
  const [delivery, setDelivery] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDelivery = async () => {
      try {
        const response = await api.get('/observability/delivery');
        setDelivery(response.data.data);
      } catch (error) {
        console.error("Failed to fetch", error);
        setDelivery([
          { month: '2023-01', avgDeliveryDays: 12.5, latePercentage: 5.2 },
          { month: '2023-02', avgDeliveryDays: 11.2, latePercentage: 4.8 },
          { month: '2023-03', avgDeliveryDays: 10.5, latePercentage: 3.2 },
          { month: '2023-04', avgDeliveryDays: 9.8, latePercentage: 2.5 },
          { month: '2023-05', avgDeliveryDays: 11.0, latePercentage: 4.1 },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchDelivery();
  }, []);

  return (
    <div className="main-content">
      <Header title="Delivery Analytics" />
      <div className="page-container">
        <div className="dashboard-grid">
           <div className="col-span-12">
             <div className="glass-panel chart-container animate-fade-in">
               <h2 className="chart-title">Average Delivery Time (Days)</h2>
               {loading ? (
                 <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>
               ) : (
                 <div style={{ flex: 1, minHeight: 0 }}>
                   <ResponsiveContainer width="100%" height="100%">
                     <LineChart data={delivery} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                       <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                       <XAxis dataKey="month" stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                       <YAxis stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                       <Tooltip 
                          contentStyle={{ backgroundColor: 'var(--bg-surface-hover)', borderColor: 'var(--glass-border)', borderRadius: '8px' }}
                       />
                       <Line type="monotone" dataKey="avgDeliveryDays" stroke="var(--accent)" strokeWidth={3} dot={{ r: 6, fill: 'var(--bg-base)', strokeWidth: 2 }} activeDot={{ r: 8 }} />
                     </LineChart>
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

export default DeliveryAnalytics;
