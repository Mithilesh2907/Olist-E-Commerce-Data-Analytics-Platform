import React, { useEffect, useState } from 'react';
import { DollarSign, ShoppingCart, Users, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StatBox from '../components/StatBox';
import Header from '../components/Header';
import { api } from '../services/api';

const Dashboard: React.FC = () => {
  const [trendsData, setTrendsData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrends = async () => {
      try {
        const response = await api.get('/revenue/trends');
        setTrendsData(response.data.data);
      } catch (error) {
        console.error("Failed to fetch data", error);
        setTrendsData([
          { date: '2023-01', revenue: 4000, orders: 240 },
          { date: '2023-02', revenue: 3000, orders: 139 },
          { date: '2023-03', revenue: 2000, orders: 980 },
          { date: '2023-04', revenue: 2780, orders: 390 },
          { date: '2023-05', revenue: 1890, orders: 480 },
          { date: '2023-06', revenue: 2390, orders: 380 },
          { date: '2023-07', revenue: 3490, orders: 430 },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchTrends();
  }, []);

  return (
    <div className="main-content">
      <Header title="Dashboard Overview" />
      <div className="page-container">
        <div className="dashboard-grid">
          <div className="col-span-3">
            <StatBox 
              title="Total Revenue" 
              value="$124,563" 
              icon={<DollarSign />} 
              trend="12.5%" 
              trendUp={true} 
            />
          </div>
          <div className="col-span-3">
            <StatBox 
              title="Total Orders" 
              value="1,245" 
              icon={<ShoppingCart />} 
              trend="8.2%" 
              trendUp={true} 
              delay="delay-100"
            />
          </div>
          <div className="col-span-3">
            <StatBox 
              title="Active Customers" 
              value="892" 
              icon={<Users />} 
              trend="3.1%" 
              trendUp={true} 
              delay="delay-200"
            />
          </div>
          <div className="col-span-3">
            <StatBox 
              title="Conversion Rate" 
              value="3.4%" 
              icon={<TrendingUp />} 
              trend="1.2%" 
              trendUp={false} 
              delay="delay-300"
            />
          </div>

          <div className="col-span-8">
            <div className="glass-panel chart-container animate-fade-in delay-200">
              <h2 className="chart-title">Revenue Trends</h2>
              {loading ? (
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>
              ) : (
                <div style={{ flex: 1, minHeight: 0 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trendsData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                      <XAxis dataKey="date" stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                      <YAxis stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'var(--bg-surface-hover)', borderColor: 'var(--glass-border)', borderRadius: '8px' }}
                        itemStyle={{ color: '#fff' }}
                      />
                      <Area type="monotone" dataKey="revenue" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </div>

          <div className="col-span-4">
             <div className="glass-panel chart-container animate-fade-in delay-300">
                <h2 className="chart-title">Recent Activity</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                   {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingBottom: '12px', borderBottom: '1px solid var(--border-color)' }}>
                         <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)' }}></div>
                         <div>
                            <div style={{ color: '#fff', fontSize: '14px', fontWeight: 500 }}>Order #100{i} Delivered</div>
                            <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>{i * 10} minutes ago</div>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
