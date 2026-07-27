import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import CampaignGenerator from './components/CampaignGenerator';
import AnalyticsView from './components/AnalyticsView';
import AdminPanel from './components/AdminPanel';
import AuthModal from './components/AuthModal';
import { fetchCurrentUser, removeAuthToken } from './services/api';

export default function App() {
  const [activeTab, setActiveTab] = useState('landing');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('authUser');
    return saved ? JSON.parse(saved) : {
      full_name: 'Alex Rivera',
      email: 'admin@marketingai.com',
      role: 'admin'
    };
  });

  useEffect(() => {
    async function restoreSession() {
      const activeUser = await fetchCurrentUser();
      if (activeUser) {
        setUser(activeUser);
      }
    }
    restoreSession();
  }, []);

  const handleLogout = () => {
    removeAuthToken();
    setUser(null);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAuth={() => setShowAuthModal(true)}
        onLogout={handleLogout}
        user={user}
      />

      <main style={{ flex: 1 }}>
        {activeTab === 'landing' && (
          <LandingPage onStart={() => setActiveTab('generator')} />
        )}

        {activeTab === 'dashboard' && (
          <Dashboard
            onNewCampaign={() => setActiveTab('generator')}
            onViewCampaign={(cmp) => setActiveTab('generator')}
          />
        )}

        {activeTab === 'generator' && (
          <CampaignGenerator onCampaignCreated={() => setActiveTab('dashboard')} />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsView />
        )}

        {activeTab === 'admin' && (
          <AdminPanel />
        )}
      </main>

      {/* FOOTER */}
      <footer style={{
        textAlign: 'center',
        padding: 24,
        borderTop: '1px solid rgba(255,255,255,0.05)',
        color: 'var(--text-subtle)',
        fontSize: '0.85rem'
      }}>
        Marketing AI &copy; 2026. Built with Google Gemini 2.5 Flash & Antigravity AI.
      </footer>

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onLoginSuccess={(userData) => setUser(userData)}
        />
      )}
    </div>
  );
}

