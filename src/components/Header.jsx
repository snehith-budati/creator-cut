import { Zap, Menu, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function Header({ onGetFeatured, onPostJob, activeTab, setActiveTab }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      background: 'hsla(226, 25%, 6%, 0.85)',
      backdropFilter: 'blur(20px) saturate(180%)',
      WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      borderBottom: '1px solid var(--border-subtle)',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>

        {/* Logo */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'var(--grad-primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: 'var(--glow-violet)',
          }}>
            <Zap size={18} fill="white" color="white" />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em' }}>
            Creator<span className="gradient-text">Cut</span>
          </span>
        </a>

        {/* Center Nav */}
        <nav style={{ display: 'flex', gap: 4, alignItems: 'center' }} className="desktop-nav">
          {[
            { id: 'directory', label: 'Directory' },
            { id: 'jobs', label: 'Job Board' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="btn btn-ghost"
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: activeTab === item.id ? 'var(--text-primary)' : 'var(--text-muted)',
                position: 'relative',
              }}
            >
              {item.label}
              {activeTab === item.id && (
                <span style={{
                  position: 'absolute', bottom: 4, left: '50%', transform: 'translateX(-50%)',
                  width: 20, height: 2, background: 'var(--grad-primary)', borderRadius: 2,
                }} />
              )}
            </button>
          ))}
        </nav>

        {/* Right CTAs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button className="btn btn-secondary btn-sm" onClick={onPostJob}>
            Post a Job
            <span style={{
              background: 'var(--grad-hot)', color: 'white', fontSize: 10, fontWeight: 700,
              padding: '2px 7px', borderRadius: 20, letterSpacing: '0.04em',
            }}>$49</span>
          </button>
          <button className="btn btn-primary btn-sm" onClick={onGetFeatured}>
            <Zap size={14} />
            Get Featured
          </button>

          {/* Mobile hamburger */}
          <button
            className="btn btn-icon"
            style={{ display: 'none' }}
            id="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div style={{
          background: 'var(--bg-elevated)',
          borderTop: '1px solid var(--border-subtle)',
          padding: '16px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}>
          {['directory', 'jobs'].map(tab => (
            <button
              key={tab}
              className="btn btn-ghost"
              style={{ justifyContent: 'flex-start', textTransform: 'capitalize' }}
              onClick={() => { setActiveTab(tab); setMobileOpen(false); }}
            >
              {tab === 'jobs' ? 'Job Board' : 'Directory'}
            </button>
          ))}
          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => { onPostJob(); setMobileOpen(false); }}>Post a Job</button>
            <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={() => { onGetFeatured(); setMobileOpen(false); }}>Get Featured</button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          #mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
