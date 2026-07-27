import React, { useState, useEffect } from 'react';
import { fetchCampaigns } from '../services/api';
import { Plus, Wand2, Layers, Sparkles, TrendingUp, CheckCircle, Clock } from 'lucide-react';

export default function Dashboard({ onNewCampaign, onViewCampaign }) {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCampaigns().then(data => {
      setCampaigns(data);
      setLoading(false);
    });
  }, []);

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px 60px 24px' }}>
      
      {/* HEADER SECTION */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: 4 }}>Campaign Dashboard</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage and inspect your active AI marketing campaigns.</p>
        </div>
        <button className="btn-primary" onClick={onNewCampaign}>
          <Plus size={18} />
          Create AI Campaign
        </button>
      </div>

      {/* METRICS ROW */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20, marginBottom: 36 }}>
        <div className="glass-panel" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Total Campaigns</span>
            <Layers size={18} color="#818cf8" />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{campaigns.length}</div>
          <span className="badge badge-primary" style={{ marginTop: 8 }}>Active Workspace</span>
        </div>

        <div className="glass-panel" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Avg AI Score</span>
            <Sparkles size={18} color="#c084fc" />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>9.4 <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ 10</span></div>
          <span className="badge badge-success" style={{ marginTop: 8 }}>High Performing</span>
        </div>

        <div className="glass-panel" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Assets Generated</span>
            <Wand2 size={18} color="#f472b6" />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{campaigns.length * 6}</div>
          <span style={{ fontSize: '0.8rem', color: '#6ee7b7' }}>+24 this week</span>
        </div>

        <div className="glass-panel" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Estimated CTR Lift</span>
            <TrendingUp size={18} color="#34d399" />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>3.8x</div>
          <span className="badge badge-success" style={{ marginTop: 8 }}>Gemini Copy Framework</span>
        </div>
      </div>

      {/* CAMPAIGNS LIST TABLE / CARDS */}
      <h3 style={{ fontSize: '1.3rem', marginBottom: 16 }}>Recent Campaigns</h3>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>Loading campaigns...</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {campaigns.map((cmp) => (
            <div 
              key={cmp.id}
              className="glass-panel"
              style={{
                padding: 20,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
              onClick={() => onViewCampaign(cmp)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: 'rgba(99, 102, 241, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Wand2 size={24} color="#a855f7" />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: 4 }}>{cmp.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Product: <strong>{cmp.product_name}</strong> • Audience: {cmp.target_audience || 'General Tech'} • Goal: {cmp.goal}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 4 }}>AI Score</div>
                  <span className="badge badge-success" style={{ fontSize: '0.8rem' }}>★ {cmp.ai_score || 9.2} / 10</span>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 4 }}>Status</div>
                  <span className={`badge ${cmp.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                    {cmp.status === 'active' ? <CheckCircle size={12}/> : <Clock size={12}/>}
                    {cmp.status || 'Active'}
                  </span>
                </div>

                <button className="btn-secondary" style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
                  Inspect
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
