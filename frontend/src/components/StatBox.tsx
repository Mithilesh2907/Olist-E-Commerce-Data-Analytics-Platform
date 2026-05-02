import React from 'react';

interface StatBoxProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  trendUp?: boolean;
  delay?: string;
}

const StatBox: React.FC<StatBoxProps> = ({ title, value, icon, trend, trendUp, delay = '' }) => {
  return (
    <div className={`glass-panel stat-box animate-fade-in ${delay}`}>
      <div className="stat-icon" style={{ color: 'var(--primary)' }}>
        {icon}
      </div>
      <div className="stat-title">{title}</div>
      <div className="stat-value">{value}</div>
      {trend && (
        <div style={{ 
          fontSize: '13px', 
          color: trendUp ? 'var(--success)' : 'var(--danger)',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          fontWeight: 500
        }}>
          {trendUp ? '↑' : '↓'} {trend}
        </div>
      )}
    </div>
  );
};

export default StatBox;
