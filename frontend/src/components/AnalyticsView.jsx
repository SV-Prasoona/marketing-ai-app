import React, { useState, useEffect } from 'react';
import { fetchAnalytics } from '../services/api';
import { BarChart3, TrendingUp, DollarSign, Calculator, Zap, Users } from 'lucide-react';

export default function AnalyticsView() {
  const [data, setData] = useState(null);
  const [budget, setBudget] = useState(1000);
  const [expectedCpc, setExpectedCpc] = useState(2.5);

  useEffect(() => {
    fetchAnalytics().then(res => setData(res));
  }, []);

  if (!data) return <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>Loading analytics...</div>;

  // ROI Calculations
  const estimatedClicks = Math.round(budget / (expectedCpc || 1));
  const estimatedLeads = Math.round(estimatedClicks * 0.046); // 4.6% conversion rate
  const estimatedRevenue = Math.round(estimatedLeads * 150); // $150 customer value

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px 60px 24px' }}>
      
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: '2rem', marginBottom: 4 }}>Campaign Analytics & ROI Calculator</h1>
        <p style={{ color: 'var(--text-muted)' }}>Real-time performance predictions and ROI estimates.</p>
      </div>

      {/* METRIC HIGHLIGHTS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20, marginBottom: 36 }}>
        <div className="glass-panel" style={{ padding: 20 }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Estimated CTR Lift</span>
          <div style={{ fontSize: '2rem', fontWeight: 800, margin: '8px 0', color: '#6ee7b7' }}>{data.estimated_ctr_lift}</div>
          <span className="badge badge-success">AIDA Framework</span>
        </div>

        <div className="glass-panel" style={{ padding: 20 }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Avg Conversion Rate</span>
          <div style={{ fontSize: '2rem', fontWeight: 800, margin: '8px 0', color: '#a855f7' }}>{data.conversion_rate_estimate}</div>
          <span className="badge badge-primary">Industry Benchmark: 2.1%</span>
        </div>

        <div className="glass-panel" style={{ padding: 20 }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>ROI Multiplier</span>
          <div style={{ fontSize: '2rem', fontWeight: 800, margin: '8px 0', color: '#f472b6' }}>{data.roi_multiplier}</div>
          <span className="badge badge-primary">Estimated Return</span>
        </div>
      </div>

      {/* INTERACTIVE ROI CALCULATOR */}
      <div className="glass-panel" style={{ padding: 32, marginBottom: 36 }}>
        <h3 style={{ fontSize: '1.3rem', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Calculator size={20} color="#6366f1" /> Interactive Ad Spend ROI Simulator
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: 8 }}>
              Monthly Ad Budget ($)
            </label>
            <input
              type="number"
              className="input-field"
              value={budget}
              onChange={e => setBudget(Number(e.target.value))}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: 8 }}>
              Target Cost Per Click (CPC $)
            </label>
            <input
              type="number"
              step="0.1"
              className="input-field"
              value={expectedCpc}
              onChange={e => setExpectedCpc(Number(e.target.value))}
            />
          </div>
        </div>

        {/* RESULTS GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
          <div className="glass-card">
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Est. Ad Clicks</span>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: 4 }}>{estimatedClicks.toLocaleString()}</div>
          </div>

          <div className="glass-card">
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Est. Conversions / Leads</span>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: 4, color: '#a855f7' }}>{estimatedLeads.toLocaleString()}</div>
          </div>

          <div className="glass-card">
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Est. Gross Revenue</span>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: 4, color: '#6ee7b7' }}>${estimatedRevenue.toLocaleString()}</div>
          </div>
        </div>
      </div>

      {/* MONTHLY TREND CHART VISUALIZATION */}
      <div className="glass-panel" style={{ padding: 32 }}>
        <h3 style={{ fontSize: '1.3rem', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
          <BarChart3 size={20} color="#a855f7" /> Growth & Conversion Trend
        </h3>

        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: 200, gap: 16, paddingTop: 20 }}>
          {data.monthly_trend.map((item, idx) => {
            const maxVal = 1800;
            const heightPct = Math.round((item.conversions / maxVal) * 100);
            return (
              <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.conversions}</span>
                <div style={{
                  width: '100%',
                  height: `${heightPct}%`,
                  background: 'var(--primary-gradient)',
                  borderRadius: 8,
                  boxShadow: '0 4px 12px rgba(168, 85, 247, 0.3)'
                }}></div>
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{item.month}</span>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
