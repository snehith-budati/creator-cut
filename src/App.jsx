import { useState, useMemo } from 'react';
import './index.css';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FreelancerGrid from './components/FreelancerGrid';
import ProfileDrawer from './components/ProfileDrawer';
import PricingModal from './components/PricingModal';
import JobBoard from './components/JobBoard';
import { ToastContainer } from './components/Toast';
import { FREELANCERS } from './data/freelancers';

const defaultFilters = {
  search: '',
  software: 'All Software',
  rating: '',
  turnaround: '',
};

export default function App() {
  const [activeTab, setActiveTab]         = useState('directory');
  const [niche, setNiche]                 = useState('video');
  const [filters, setFilters]             = useState(defaultFilters);
  const [selectedFreelancer, setSelected] = useState(null);
  const [showPricing, setShowPricing]     = useState(false);

  // Handle niche switch — reset software filter
  const handleNicheChange = (n) => {
    setNiche(n);
    setFilters(f => ({ ...f, software: 'All Software' }));
  };

  // Filter freelancers
  const filteredFreelancers = useMemo(() => {
    return FREELANCERS.filter(fl => {
      if (!fl.niches.includes(niche)) return false;

      if (filters.search) {
        const q = filters.search.toLowerCase();
        const matches =
          fl.name.toLowerCase().includes(q) ||
          fl.title.toLowerCase().includes(q) ||
          fl.tags.some(t => t.toLowerCase().includes(q)) ||
          fl.location.toLowerCase().includes(q) ||
          fl.software.some(s => s.toLowerCase().includes(q));
        if (!matches) return false;
      }

      if (filters.software && filters.software !== 'All Software') {
        if (!fl.software.includes(filters.software)) return false;
      }

      if (filters.rating) {
        if (fl.rating < parseFloat(filters.rating)) return false;
      }

      if (filters.turnaround) {
        const hours = { '12h': 12, '24h': 24, '3d': 72 };
        const maxHours = hours[filters.turnaround];
        const flHours = fl.turnaround.includes('h')
          ? parseInt(fl.turnaround)
          : parseInt(fl.turnaround) * 24;
        if (flHours > maxHours) return false;
      }

      return true;
    });
  }, [niche, filters]);

  return (
    <>
      {/* Ambient Background */}
      <div className="bg-grid">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      {/* App Shell */}
      <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>
        <Header
          onGetFeatured={() => setShowPricing(true)}
          onPostJob={() => setActiveTab('jobs')}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {activeTab === 'directory' ? (
          <>
            <HeroSection
              niche={niche}
              setNiche={handleNicheChange}
              filters={filters}
              setFilters={setFilters}
              onGetFeatured={() => setShowPricing(true)}
              totalCount={FREELANCERS.length}
            />
            <FreelancerGrid
              freelancers={filteredFreelancers}
              onSelect={setSelected}
              onGetFeatured={() => setShowPricing(true)}
            />
          </>
        ) : (
          <>
            {/* Job Board page header padding */}
            <div style={{ paddingTop: 88 }} />
            <JobBoard niche={niche} />
          </>
        )}

        {/* Footer */}
        <footer style={{
          borderTop: '1px solid var(--border-subtle)',
          padding: '40px 0',
          marginTop: 40,
          position: 'relative', zIndex: 1,
        }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 28, height: 28, borderRadius: 8,
                background: 'var(--grad-primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ color: 'white', fontSize: 14 }}>⚡</span>
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800 }}>
                Creator<span className="gradient-text">Cut</span>
              </span>
            </div>

            <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
              {['About', 'Blog', 'Pricing', 'Privacy', 'Terms', 'Support'].map(link => (
                <a key={link} href="#" style={{ fontSize: 13, color: 'var(--text-muted)', transition: 'var(--transition)' }}
                  onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
                >
                  {link}
                </a>
              ))}
            </div>

            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              © 2026 CreatorCut · Stripe Secured
            </div>
          </div>
        </footer>
      </div>

      {/* Overlays */}
      {selectedFreelancer && (
        <ProfileDrawer
          freelancer={selectedFreelancer}
          onClose={() => setSelected(null)}
          onHire={() => { setSelected(null); setShowPricing(true); }}
        />
      )}

      {showPricing && (
        <PricingModal onClose={() => setShowPricing(false)} />
      )}

      <ToastContainer />
    </>
  );
}
