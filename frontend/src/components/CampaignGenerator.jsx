import React, { useState } from 'react';
import { generateCampaign } from '../services/api';
import { Wand2, Sparkles, ArrowRight, ArrowLeft, Check, Copy, Download, Target, Mail, Share2, Layers } from 'lucide-react';

export default function CampaignGenerator({ onCampaignCreated }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    product_name: 'Antigravity Cloud IDE',
    description: 'AI-powered cloud development workspace providing pair programming subagents for rapid code generation and testing.',
    target_audience: 'Software Engineers, Tech Leads & Startup Founders',
    goal: 'Product Launch & Free Trial Signups',
    tone: 'Bold, Technical & Direct',
    channels: ['google_ads', 'meta_ads', 'email_drip', 'linkedin']
  });

  // Generated Campaign Result
  const [result, setResult] = useState(null);

  const handleChannelToggle = (channelKey) => {
    if (formData.channels.includes(channelKey)) {
      setFormData({ ...formData, channels: formData.channels.filter(c => c !== channelKey) });
    } else {
      setFormData({ ...formData, channels: [...formData.channels, channelKey] });
    }
  };

  const handleGenerate = async () => {
    setLoading(true);
    setStep(3);
    const campaignResult = await generateCampaign(formData);
    setResult(campaignResult);
    setLoading(false);
  };

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(typeof text === 'string' ? text : JSON.stringify(text, null, 2));
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 24px 60px 24px' }}>
      
      {/* WIZARD HEADER & PROGRESS STEPPER */}
      <div style={{ textAlign: 'center', marginBottom: 36 }}>
        <h1 style={{ fontSize: '2.2rem', marginBottom: 8 }}>
          AI Multi-Channel Campaign Generator
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>Powered by Google Gemini 2.5 Flash Structured Copy Engine</p>

        {/* Step Indicators */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginTop: 24 }}>
          <div className={`badge ${step >= 1 ? 'badge-primary' : ''}`} style={{ padding: '6px 16px' }}>
            1. Product & Audience
          </div>
          <div style={{ width: 30, height: 1, background: 'rgba(255,255,255,0.1)' }}></div>
          <div className={`badge ${step >= 2 ? 'badge-primary' : ''}`} style={{ padding: '6px 16px' }}>
            2. Goal, Tone & Channels
          </div>
          <div style={{ width: 30, height: 1, background: 'rgba(255,255,255,0.1)' }}></div>
          <div className={`badge ${step === 3 ? 'badge-success' : ''}`} style={{ padding: '6px 16px' }}>
            3. AI Asset Results
          </div>
        </div>
      </div>

      {/* STEP 1: PRODUCT & AUDIENCE DETAILS */}
      {step === 1 && (
        <div className="glass-panel" style={{ padding: 32 }}>
          <h3 style={{ fontSize: '1.3rem', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Target size={20} color="#a855f7" /> Step 1: Product & Audience Context
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                Product / Service Name *
              </label>
              <input
                type="text"
                className="input-field"
                value={formData.product_name}
                onChange={e => setFormData({ ...formData, product_name: e.target.value })}
                placeholder="e.g. Antigravity Cloud"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                Product Description & Value Proposition *
              </label>
              <textarea
                className="input-field"
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe key features, benefits, and problem solved..."
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                Target Audience Persona *
              </label>
              <input
                type="text"
                className="input-field"
                value={formData.target_audience}
                onChange={e => setFormData({ ...formData, target_audience: e.target.value })}
                placeholder="e.g. E-commerce founders running Shopify stores"
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 32 }}>
            <button className="btn-primary" onClick={() => setStep(2)}>
              Next Step <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: GOAL, TONE & CHANNEL SELECTION */}
      {step === 2 && (
        <div className="glass-panel" style={{ padding: 32 }}>
          <h3 style={{ fontSize: '1.3rem', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Wand2 size={20} color="#ec4899" /> Step 2: Campaign Strategy & Target Channels
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                  Primary Campaign Goal
                </label>
                <select
                  className="input-field"
                  value={formData.goal}
                  onChange={e => setFormData({ ...formData, goal: e.target.value })}
                >
                  <option value="Product Launch & Free Trial Signups">Product Launch & Free Trial Signups</option>
                  <option value="Lead Generation & Demo Bookings">Lead Generation & Demo Bookings</option>
                  <option value="Brand Awareness & Retargeting">Brand Awareness & Retargeting</option>
                  <option value="Customer Retention & Drip Nurture">Customer Retention & Drip Nurture</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                  Tone of Voice
                </label>
                <select
                  className="input-field"
                  value={formData.tone}
                  onChange={e => setFormData({ ...formData, tone: e.target.value })}
                >
                  <option value="Bold, Technical & Direct">Bold, Technical & Direct</option>
                  <option value="Professional & Authoritative">Professional & Authoritative</option>
                  <option value="Witty, High Energy & Conversational">Witty, High Energy & Conversational</option>
                  <option value="Urgent & Results-Driven (Direct Response)">Urgent & Results-Driven (Direct Response)</option>
                </select>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: 12 }}>
                Target Channels to Generate
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
                {[
                  { key: 'google_ads', label: 'Google Search Ads', icon: <Target size={16}/> },
                  { key: 'meta_ads', label: 'Meta / Instagram Ads', icon: <Sparkles size={16}/> },
                  { key: 'email_drip', label: 'Email Drip Sequence', icon: <Mail size={16}/> },
                  { key: 'linkedin', label: 'LinkedIn Article / Post', icon: <Share2 size={16}/> }
                ].map(ch => (
                  <div
                    key={ch.key}
                    onClick={() => handleChannelToggle(ch.key)}
                    className="glass-card"
                    style={{
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      border: formData.channels.includes(ch.key) ? '1px solid var(--accent-purple)' : '1px solid rgba(255,255,255,0.06)',
                      background: formData.channels.includes(ch.key) ? 'rgba(168, 85, 247, 0.15)' : 'rgba(15, 23, 42, 0.6)'
                    }}
                  >
                    {ch.icon}
                    <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{ch.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 32 }}>
            <button className="btn-secondary" onClick={() => setStep(1)}>
              <ArrowLeft size={18} /> Back
            </button>

            <button className="btn-primary" onClick={handleGenerate}>
              <Sparkles size={18} /> Generate Campaign Assets
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: RESULTS PREVIEW & EXPORT */}
      {step === 3 && (
        <div>
          {loading ? (
            <div className="glass-panel" style={{ padding: 60, textAlign: 'center' }}>
              <div className="glow-animation" style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--primary-gradient)', margin: '0 auto 20px auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Sparkles size={32} color="#fff" />
              </div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: 8 }}>Gemini AI is crafting your campaign...</h2>
              <p style={{ color: 'var(--text-muted)' }}>Structuring copy, persona triggers, email drips, and headline character limits.</p>
            </div>
          ) : result && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              
              {/* CAMPAIGN HEADER */}
              <div className="glass-panel" style={{ padding: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <span className="badge badge-success" style={{ marginBottom: 8 }}>AI Generated • Score {result.assets?.ai_score || 9.4} / 10</span>
                  <h2 style={{ fontSize: '1.6rem' }}>{result.title || result.assets?.title}</h2>
                </div>

                <div style={{ display: 'flex', gap: 12 }}>
                  <button className="btn-secondary" onClick={() => copyToClipboard(result.assets, 'all')}>
                    {copiedKey === 'all' ? <Check size={16} color="#6ee7b7" /> : <Copy size={16} />}
                    {copiedKey === 'all' ? 'Copied JSON!' : 'Copy Full Campaign'}
                  </button>
                  <button className="btn-primary" onClick={() => setStep(1)}>
                    + New Campaign
                  </button>
                </div>
              </div>

              {/* TARGET PERSONA ANALYSIS */}
              {result.assets?.target_persona_summary && (
                <div className="glass-panel" style={{ padding: 24 }}>
                  <h3 style={{ fontSize: '1.2rem', color: 'var(--accent-purple)', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Target size={18} /> Target Persona Insights
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                    <div className="glass-card">
                      <h4 style={{ fontSize: '0.95rem', marginBottom: 8, color: 'var(--text-main)' }}>Key Pain Points</h4>
                      <ul style={{ paddingLeft: 18, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        {result.assets.target_persona_summary.key_pain_points.map((pt, idx) => (
                          <li key={idx} style={{ marginBottom: 4 }}>{pt}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="glass-card">
                      <h4 style={{ fontSize: '0.95rem', marginBottom: 8, color: 'var(--text-main)' }}>Core Desires & Triggers</h4>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                        {result.assets.target_persona_summary.buying_trigger}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* GOOGLE ADS COPY */}
              {result.assets?.google_ads && (
                <div className="glass-panel" style={{ padding: 24 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                    <h3 style={{ fontSize: '1.2rem', color: '#60a5fa', display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Target size={18} /> Google Search Ads Copy
                    </h3>
                    <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={() => copyToClipboard(result.assets.google_ads, 'gads')}>
                      {copiedKey === 'gads' ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div className="glass-card">
                      <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 8 }}>Headlines (Max 30 Chars)</h4>
                      {result.assets.google_ads.headlines.map((hl, idx) => (
                        <div key={idx} style={{ fontSize: '0.95rem', fontWeight: 600, color: '#93c5fd', marginBottom: 6 }}>
                          • {hl}
                        </div>
                      ))}
                    </div>

                    <div className="glass-card">
                      <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 8 }}>Ad Descriptions</h4>
                      {result.assets.google_ads.descriptions.map((desc, idx) => (
                        <p key={idx} style={{ fontSize: '0.9rem', color: 'var(--text-main)', marginBottom: 6 }}>
                          {desc}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* EMAIL DRIP SEQUENCE */}
              {result.assets?.email_drip && (
                <div className="glass-panel" style={{ padding: 24 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                    <h3 style={{ fontSize: '1.2rem', color: '#f472b6', display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Mail size={18} /> Automated Email Drip Sequence
                    </h3>
                    <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={() => copyToClipboard(result.assets.email_drip, 'emails')}>
                      {copiedKey === 'emails' ? 'Copied' : 'Copy All Emails'}
                    </button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {result.assets.email_drip.map((email, idx) => (
                      <div key={idx} className="glass-card">
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                          <span className="badge badge-primary">Step {email.step || idx + 1} ({email.trigger_delay})</span>
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Subject: {email.subject}</span>
                        </div>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', whiteSpace: 'pre-line', lineHeight: 1.6 }}>
                          {email.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* LINKEDIN & SOCIAL POST */}
              {result.assets?.linkedin && (
                <div className="glass-panel" style={{ padding: 24 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                    <h3 style={{ fontSize: '1.2rem', color: '#c084fc', display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Share2 size={18} /> LinkedIn & Social Content
                    </h3>
                    <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={() => copyToClipboard(result.assets.linkedin, 'linkedin')}>
                      {copiedKey === 'linkedin' ? 'Copied' : 'Copy Post'}
                    </button>
                  </div>

                  <div className="glass-card">
                    <p style={{ fontSize: '0.95rem', color: 'var(--text-main)', whiteSpace: 'pre-line', lineHeight: 1.6, marginBottom: 12 }}>
                      {result.assets.linkedin.post_content}
                    </p>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {result.assets.linkedin.hashtags?.map((tag, idx) => (
                        <span key={idx} style={{ color: '#818cf8', fontSize: '0.85rem', fontWeight: 600 }}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}
        </div>
      )}

    </div>
  );
}
