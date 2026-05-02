import React from 'react';
import { Bell, Search, User } from 'lucide-react';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className="header">
      <h1 className="page-title">{title}</h1>
      <div className="header-actions">
        <div style={{ display: 'flex', gap: '20px', color: 'var(--text-muted)' }}>
          <Search size={20} style={{ cursor: 'pointer' }} className="hover:text-white transition-colors" />
          <Bell size={20} style={{ cursor: 'pointer' }} className="hover:text-white transition-colors" />
          <User size={20} style={{ cursor: 'pointer' }} className="hover:text-white transition-colors" />
        </div>
      </div>
    </header>
  );
};

export default Header;
