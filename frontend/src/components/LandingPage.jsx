import React from 'react';
import { Sparkles, ArrowRight, Wand2, Zap, Target, ShieldCheck, CheckCircle2, Layers } from 'lucide-react';

export default function LandingPage({ onStart }) {
  return (
    <div style={{ padding: '0 24px 60px 24px', maxWidth: 1200, margin: '0 auto' }}>
      
      {/* HERO SECTION */}
      <section style={{ textAlign: 'center', padding: '60px 0 40px 0' }}>
        <div className="badge badge-primary" style={{ marginBottom: 20 }}>
          <Sparkles size={14} /> Powered by Google Gemini 2.5 Flash
        </div>

        <h1 style={{ fontSize: '3.5rem', fontWeight: 800, lineHeight: 1.1, marginBottom: 20 }}>
          Generate Multi-Channel <br />
          <span className="gradient-text">AI Marketing Campaigns</span> in Seconds
        </h1>

        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: 700, margin: '0 auto 32px auto', lineHeight: 1.6 }}>
          Transform simple product briefs into production-grade Google Search Ads, Meta Copy, Email Drip Sequences, and Target Persona Insights instantly.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
          <button className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }} onClick={onStart}>
            <Wand2 size={20} />
            Launch AI Campaign Generator
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* INTERACTIVE PREVIEW DEMO CARD */}
      <section className="glass-panel" style={{ padding: 24, margin: '20px 0 60px 0', border: '1px solid rgba(168, 85, 247, 0.3)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ef4444' }}></div>
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#f59e0b' }}></div>
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#10b981' }}></div>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginLeft: 8 }}>Gemini Campaign Engine Preview</span>
          </div>
          <span className="badge badge-success">Live Structured JSON Mode</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="glass-card">
            <h4 style={{ color: 'var(--accent-purple)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Target size={16} /> Product Input Brief
            </h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: 12 }}>
              <strong>Product:</strong> Antigravity Cloud IDE<br/>
              <strong>Goal:</strong> Product Launch & Trial Signups<br/>
              <strong>Audience:</strong> Software Engineers & Tech Leads<br/>
              <strong>Tone:</strong> Bold & Technical
            </p>
          </div>

          <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)' }}>
            <h4 style={{ color: 'var(--accent-pink)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={16} /> AI Output Sample
            </h4>
            <div style={{ fontSize: '0.85rem', fontFamily: 'monospace', color: '#6ee7b7' }}>
              {"{\n  \"google_ad_headline\": \"Build Apps 10x Faster with AI\",\n  \"email_subject\": \"Welcome to Antigravity Cloud 🚀\",\n  \"ctr_estimate\": \"4.8%\",\n  \"persona_trigger\": \"Automate boilerplates\"\n}"}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE GRID */}
      <section style={{ margin: '60px 0' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: 40 }}>
          Built for Modern Growth Teams
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
          <div className="glass-panel" style={{ padding: 28 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(99, 102, 241, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
              <Zap size={24} color="#818cf8" />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: 8 }}>Multi-Channel Drips</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.5 }}>
              Generate synchronized campaigns across Google Search Ads, Meta Display Copy, LinkedIn articles, and Email drip sequences.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: 28 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(168, 85, 247, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
              <Target size={24} color="#c084fc" />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: 8 }}>Audience Persona Profiling</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.5 }}>
              Deep psychological breakdown of customer pain points, buying triggers, and objections for laser-focused messaging.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: 28 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(236, 72, 153, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
              <ShieldCheck size={24} color="#f472b6" />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: 8 }}>Enterprise Supabase RLS</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.5 }}>
              Multi-tenant security with Row Level Security guarantees complete isolation for organization data and assets.
            </p>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section style={{ margin: '80px 0 40px 0' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: 12 }}>Flexible Pricing Plans</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: 40 }}>Start generating campaigns for free today.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          {/* Free Tier */}
          <div className="glass-panel" style={{ padding: 32 }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: 8 }}>Starter</h3>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: 16 }}>$0 <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/ mo</span></div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24, fontSize: '0.95rem', color: 'var(--text-muted)' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}><CheckCircle2 size={16} color="#10b981"/> 10 AI Campaigns / mo</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}><CheckCircle2 size={16} color="#10b981"/> Google & Meta Ads Copy</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}><CheckCircle2 size={16} color="#10b981"/> Gemini 2.5 Flash Engine</li>
            </ul>
            <button className="btn-secondary" style={{ width: '100%', justifyContent: 'center' }} onClick={onStart}>Get Started Free</button>
          </div>

          {/* Pro Tier */}
          <div className="glass-panel" style={{ padding: 32, border: '2px solid var(--accent-purple)', position: 'relative' }}>
            <div className="badge badge-primary" style={{ position: 'absolute', top: -12, right: 20 }}>Most Popular</div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: 8 }}>Pro Growth</h3>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: 16 }}>$49 <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/ mo</span></div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24, fontSize: '0.95rem', color: 'var(--text-muted)' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}><CheckCircle2 size={16} color="#10b981"/> Unlimited AI Campaigns</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}><CheckCircle2 size={16} color="#10b981"/> Multi-Channel Drip Sequences</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}><CheckCircle2 size={16} color="#10b981"/> Target Persona Profiling</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}><CheckCircle2 size={16} color="#10b981"/> Priority Gemini API Access</li>
            </ul>
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={onStart}>Start 14-Day Trial</button>
          </div>
        </div>
      </section>
    </div>
  );
}
