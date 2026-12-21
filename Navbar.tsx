import React from 'react';
import { Search, Bell, User } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <header style={{ height: 'var(--navbar-height)', borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-surface)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--bg-primary)', padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-color)', width: '300px' }}>
        <Search size={16} color="var(--text-muted)" />
        <input placeholder="Search or press Ctrl+K..." style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', color: 'var(--text-primary)' }} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button style={{ padding: '8px', color: 'var(--text-secondary)' }}>
          <Bell size={18} />
        </button>
        <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-primary)' }}>
          <User size={18} />
        </div>
      </div>
    </header>
  );
};

export default Navbar;