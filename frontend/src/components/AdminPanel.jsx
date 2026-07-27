import React, { useState, useEffect } from 'react';
import { fetchAdminMetrics } from '../services/api';
import { ShieldCheck, Cpu, Key, UserCheck, Activity, RefreshCw } from 'lucide-react';

export default function AdminPanel() {
  const [metrics, setMetrics] = useState(null);

  useEffect(() => {
    fetchAdminMetrics().then(res => setMetrics(res));
  }, []);

  if (!metrics) return <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>Loading Admin System Metrics...</div>;

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px 60px 24px' }}>
      
      <div style={{ marginBottom: 32, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: 4 }}>System Administration & Token Control</h1>
          <p style={{ color: 'var(--text-muted)' }}>Monitor Gemini API tokens, RBAC roles, and operational health.</p>
        </div>
        <span className="badge badge-success" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
          <Activity size={14}/> {metrics.system_status}
        </span>
      </div>

      {/* SYSTEM CARDS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20, marginBottom: 36 }}>
        <div className="glass-panel" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>AI Model Engine</span>
            <Cpu size={18} color="#a855f7" />
          </div>
          <div style={{ fontSize: '1.4rem', fontWeight: 700 }}>{metrics.model_in_use}</div>
          <span className="badge badge-primary" style={{ marginTop: 8 }}>Structured JSON Enabled</span>
        </div>

        <div className="glass-panel" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Total Tokens Consumed</span>
            <RefreshCw size={18} color="#6366f1" />
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800 }}>{metrics.total_tokens_consumed.toLocaleString()}</div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>~ ${metrics.total_estimated_cost_usd} USD</span>
        </div>

        <div className="glass-panel" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Avg API Response Latency</span>
            <Activity size={18} color="#ec4899" />
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800 }}>{metrics.average_latency_ms} ms</div>
          <span className="badge badge-success" style={{ marginTop: 8 }}>Fast Execution</span>
        </div>
      </div>

      {/* USER MANAGEMENT & RBAC TABLE */}
      <div className="glass-panel" style={{ padding: 28, marginBottom: 36 }}>
        <h3 style={{ fontSize: '1.2rem', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
          <UserCheck size={18} color="#a855f7" /> Organization User Accounts & Roles (RBAC)
        </h3>

        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              <th style={{ padding: '12px 16px' }}>User Name</th>
              <th style={{ padding: '12px 16px' }}>Email Address</th>
              <th style={{ padding: '12px 16px' }}>Role</th>
              <th style={{ padding: '12px 16px' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <td style={{ padding: '14px 16px', fontWeight: 600 }}>Alex Rivera</td>
              <td style={{ padding: '14px 16px', color: 'var(--text-muted)' }}>admin@marketingai.com</td>
              <td style={{ padding: '14px 16px' }}><span className="badge badge-primary">Admin</span></td>
              <td style={{ padding: '14px 16px' }}><span className="badge badge-success">Active</span></td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <td style={{ padding: '14px 16px', fontWeight: 600 }}>Sarah Chen</td>
              <td style={{ padding: '14px 16px', color: 'var(--text-muted)' }}>sarah@acme.com</td>
              <td style={{ padding: '14px 16px' }}><span className="badge badge-primary">Manager</span></td>
              <td style={{ padding: '14px 16px' }}><span className="badge badge-success">Active</span></td>
            </tr>
            <tr>
              <td style={{ padding: '14px 16px', fontWeight: 600 }}>Marcus Vance</td>
              <td style={{ padding: '14px 16px', color: 'var(--text-muted)' }}>marcus@agency.io</td>
              <td style={{ padding: '14px 16px' }}><span className="badge badge-warning">Creator</span></td>
              <td style={{ padding: '14px 16px' }}><span className="badge badge-success">Active</span></td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
}
