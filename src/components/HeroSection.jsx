import { Search, Sliders, Star, Clock, DollarSign, ChevronDown, Zap, TrendingUp, Users, Award } from 'lucide-react';
import { NICHES, SOFTWARE_OPTIONS } from '../data/freelancers';

export default function HeroSection({ niche, setNiche, filters, setFilters, onGetFeatured, totalCount }) {
  const softwareList = SOFTWARE_OPTIONS[niche] || SOFTWARE_OPTIONS.video;

  const stats = [
    { value: `${totalCount}+`, label: 'Vetted Creators', icon: Users },
    { value: '4.96', label: 'Avg Rating', icon: Star },
    { value: '98%', label: 'Satisfaction', icon: Award },
    { value: '< 24h', label: 'Avg Delivery', icon: Clock },
  ];

  return (
    <section style={{ paddingTop: 120, paddingBottom: 60, position: 'relative', zIndex: 1 }}>
      <div className="container">

        {/* Top Badge */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 28 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '8px 18px', borderRadius: 'var(--radius-full)',
            background: 'hsla(264,100%,68%,0.1)',
            border: '1px solid hsla(264,100%,68%,0.25)',
            fontSize: 13, fontWeight: 600, color: 'var(--accent-violet)',
          }}>
            <TrendingUp size={14} />
            <span>The Curated Niche Creator Marketplace</span>
            <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>· Invite-only quality</span>
          </div>
        </div>

        {/* Headline */}
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(40px, 7vw, 80px)',
          fontWeight: 800,
          lineHeight: 1.05,
          textAlign: 'center',
          letterSpacing: '-0.03em',
          marginBottom: 20,
        }}>
          {niche === 'video' ? (
            <>
              Hire Elite<br />
              <span className="gradient-text">Short-Form</span> Editors
            </>
          ) : (
            <>
              Hire Elite<br />
              <span className="gradient-text">Webflow & Framer</span> Devs
            </>
          )}
        </h1>

        <p style={{
          textAlign: 'center', fontSize: 18, color: 'var(--text-secondary)',
          maxWidth: 560, margin: '0 auto 40px', lineHeight: 1.65,
        }}>
          {niche === 'video'
            ? 'Hand-picked TikTok, Reels & Shorts editors with verified portfolios, lightning-fast turnaround, and proven results.'
            : 'Elite no-code builders specializing in Webflow & Framer — from SaaS landing pages to fully animated, award-worthy sites.'
          }
        </p>

        {/* Niche Toggle */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 40 }}>
          <div className="niche-toggle">
            {NICHES.map(n => (
              <button
                key={n.id}
                className={`niche-btn${niche === n.id ? ' active' : ''}`}
                onClick={() => setNiche(n.id)}
              >
                <span>{n.emoji}</span>
                <span>{n.label}</span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 400 }}>{n.subtitle}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div style={{
          background: 'var(--bg-card)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid var(--border-card)',
          borderRadius: 'var(--radius-xl)',
          padding: '20px 24px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 12,
          alignItems: 'center',
          boxShadow: '0 20px 60px hsla(0,0%,0%,0.3)',
          maxWidth: 900,
          margin: '0 auto 32px',
        }}>
          {/* Search Input */}
          <div style={{ position: 'relative', flex: '1 1 220px', minWidth: 0 }}>
            <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              className="form-input"
              placeholder="Search by name, style, or niche..."
              value={filters.search}
              onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
              style={{ paddingLeft: 40, background: 'hsla(226,25%,8%,0.6)' }}
            />
          </div>

          {/* Software Filter */}
          <div style={{ position: 'relative', flex: '0 1 180px' }}>
            <select
              className="form-select"
              value={filters.software}
              onChange={e => setFilters(f => ({ ...f, software: e.target.value }))}
              style={{ background: 'hsla(226,25%,8%,0.6)' }}
            >
              {softwareList.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          {/* Rating Filter */}
          <div style={{ position: 'relative', flex: '0 1 150px' }}>
            <select
              className="form-select"
              value={filters.rating}
              onChange={e => setFilters(f => ({ ...f, rating: e.target.value }))}
              style={{ background: 'hsla(226,25%,8%,0.6)' }}
            >
              <option value="">Any Rating</option>
              <option value="4.5">4.5+ Stars</option>
              <option value="4.8">4.8+ Stars</option>
              <option value="4.9">4.9+ Stars</option>
            </select>
          </div>

          {/* Turnaround */}
          <div style={{ flex: '0 1 160px' }}>
            <select
              className="form-select"
              value={filters.turnaround}
              onChange={e => setFilters(f => ({ ...f, turnaround: e.target.value }))}
              style={{ background: 'hsla(226,25%,8%,0.6)' }}
            >
              <option value="">Any Turnaround</option>
              <option value="12h">Under 12 hours</option>
              <option value="24h">Under 24 hours</option>
              <option value="3d">Under 3 days</option>
            </select>
          </div>

          {/* Search Button */}
          <button className="btn btn-primary" style={{ flex: '0 0 auto' }}>
            <Search size={15} />
            Search
          </button>
        </div>

        {/* Stats Row */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 'clamp(24px, 5vw, 64px)',
          flexWrap: 'wrap',
        }}>
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="stat-item" style={{ animation: `countUp 0.5s ease ${i * 0.1}s both` }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                  <Icon size={16} style={{ color: 'var(--accent-violet)' }} />
                  <div className="stat-value gradient-text">{stat.value}</div>
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
