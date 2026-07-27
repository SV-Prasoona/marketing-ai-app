import React from 'react';
import { Sparkles, LayoutDashboard, Wand2, BarChart3, ShieldCheck, LogIn, LogOut, User } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, onOpenAuth, onLogout, user }) {
  return (
    <header className="glass-panel" style={{
      position: 'sticky',
      top: 16,
      zIndex: 100,
      margin: '0 24px 24px 24px',
      padding: '12px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      {/* Brand Logo */}
      <div 
        onClick={() => setActiveTab('landing')}
        style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
      >
        <div style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          background: 'var(--primary-gradient)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 16px rgba(168, 85, 247, 0.4)'
        }}>
          <Sparkles size={20} color="#fff" />
        </div>
        <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
          Marketing<span className="gradient-text">AI</span>
        </span>
      </div>

      {/* Navigation Links */}
      <nav style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button
          className={`btn-secondary ${activeTab === 'dashboard' ? 'badge-primary' : ''}`}
          style={{ background: activeTab === 'dashboard' ? 'rgba(99, 102, 241, 0.15)' : 'transparent', border: 'none' }}
          onClick={() => setActiveTab('dashboard')}
        >
          <LayoutDashboard size={16} />
          Dashboard
        </button>

        <button
          className={`btn-secondary ${activeTab === 'generator' ? 'badge-primary' : ''}`}
          style={{ background: activeTab === 'generator' ? 'rgba(99, 102, 241, 0.15)' : 'transparent', border: 'none' }}
          onClick={() => setActiveTab('generator')}
        >
          <Wand2 size={16} color="#c084fc" />
          Campaign AI
        </button>

        <button
          className={`btn-secondary ${activeTab === 'analytics' ? 'badge-primary' : ''}`}
          style={{ background: activeTab === 'analytics' ? 'rgba(99, 102, 241, 0.15)' : 'transparent', border: 'none' }}
          onClick={() => setActiveTab('analytics')}
        >
          <BarChart3 size={16} />
          Analytics
        </button>

        <button
          className={`btn-secondary ${activeTab === 'admin' ? 'badge-primary' : ''}`}
          style={{ background: activeTab === 'admin' ? 'rgba(99, 102, 241, 0.15)' : 'transparent', border: 'none' }}
          onClick={() => setActiveTab('admin')}
        >
          <ShieldCheck size={16} />
          Admin Panel
        </button>
      </nav>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.1)' }}>
              <User size={16} color="#a855f7" />
              <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user.full_name || 'User'}</span>
              <span className="badge badge-primary" style={{ fontSize: '0.65rem', textTransform: 'capitalize' }}>
                {user.role || 'manager'}
              </span>
            </div>
            <button
              onClick={onLogout}
              title="Sign Out"
              className="btn-secondary"
              style={{ padding: '8px 12px', fontSize: '0.82rem', background: 'rgba(239, 68, 68, 0.1)', color: '#f87171', border: '1px solid rgba(239, 68, 68, 0.2)' }}
            >
              <LogOut size={15} />
              Logout
            </button>
          </div>
        ) : (
          <button className="btn-primary" onClick={onOpenAuth} style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
            <LogIn size={16} />
            Sign In
          </button>
        )}
      </div>
    </header>
  );
}

