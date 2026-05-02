import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import { api } from '../services/api';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const ProductInsights: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const COLORS = ['#6366f1', '#8b5cf6', '#14b8a6', '#f59e0b', '#f43f5e'];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/products/top');
        setProducts(response.data.data.slice(0, 5));
      } catch (error) {
        console.error("Failed to fetch", error);
        setProducts([
          { name: 'health_beauty', itemsSold: 4000, revenue: 2400 },
          { name: 'computers_accessories', itemsSold: 3000, revenue: 1398 },
          { name: 'bed_bath_table', itemsSold: 2000, revenue: 9800 },
          { name: 'sports_leisure', itemsSold: 2780, revenue: 3908 },
          { name: 'furniture_decor', itemsSold: 1890, revenue: 4800 },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="main-content">
      <Header title="Product Insights" />
      <div className="page-container">
        <div className="dashboard-grid">
           <div className="col-span-12">
             <div className="glass-panel chart-container animate-fade-in" style={{ height: '500px' }}>
               <h2 className="chart-title">Top Product Categories</h2>
               {loading ? (
                 <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>
               ) : (
                 <div style={{ flex: 1, minHeight: 0 }}>
                   <ResponsiveContainer width="100%" height="100%">
                     <PieChart>
                       <Pie
                         data={products}
                         cx="50%"
                         cy="50%"
                         innerRadius={100}
                         outerRadius={150}
                         paddingAngle={5}
                         dataKey="itemsSold"
                         stroke="none"
                       >
                         {products.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                         ))}
                       </Pie>
                       <Tooltip
                          contentStyle={{ backgroundColor: 'var(--bg-surface-hover)', borderColor: 'var(--glass-border)', borderRadius: '8px', color: '#fff' }}
                          itemStyle={{ color: '#fff' }}
                       />
                       <Legend wrapperStyle={{ color: 'var(--text-muted)' }} />
                     </PieChart>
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

export default ProductInsights;
