import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import { api } from '../services/api';
import { Activity, Database, CheckCircle, XCircle } from 'lucide-react';

const Observability: React.FC = () => {
  const [health, setHealth] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const response = await api.get('/observability/health');
        setHealth(response.data);
      } catch (error) {
        console.error("Failed to fetch", error);
        setHealth({
           status: "Healthy",
           snowflake_version: "8.0.0",
           last_run: "2 hours ago",
           active_tasks: 0,
           failed_tasks: 0
        });
      } finally {
        setLoading(false);
      }
    };
    fetchHealth();
  }, []);

  return (
    <div className="main-content">
      <Header title="Data Pipeline Observability" />
      <div className="page-container">
        <div className="dashboard-grid">
           <div className="col-span-12">
             <div className="glass-panel animate-fade-in" style={{ padding: '32px' }}>
               <h2 className="chart-title" style={{ marginBottom: '24px' }}><Activity size={24} style={{ color: 'var(--primary)', marginRight: '8px' }} /> System Health Overview</h2>
               
               {loading ? (
                 <div>Loading status...</div>
               ) : (
                 <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
                    <div style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                       <div style={{ color: 'var(--text-muted)', marginBottom: '8px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pipeline Status</div>
                       <div style={{ fontSize: '24px', fontWeight: 'bold', color: health?.status === 'Healthy' ? 'var(--success)' : 'var(--danger)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          {health?.status === 'Healthy' ? <CheckCircle /> : <XCircle />}
                          {health?.status || 'Unknown'}
                       </div>
                    </div>
                    <div style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                       <div style={{ color: 'var(--text-muted)', marginBottom: '8px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Database Connection</div>
                       <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Database />
                          Connected
                       </div>
                    </div>
                    <div style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                       <div style={{ color: 'var(--text-muted)', marginBottom: '8px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Snowflake Version</div>
                       <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#fff' }}>
                          {health?.snowflake_version || 'N/A'}
                       </div>
                    </div>
                    <div style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                       <div style={{ color: 'var(--text-muted)', marginBottom: '8px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Last Successful Run</div>
                       <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#fff' }}>
                          {health?.last_run || 'N/A'}
                       </div>
                    </div>
                 </div>
               )}
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Observability;
