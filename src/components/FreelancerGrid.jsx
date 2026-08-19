import FreelancerCard from './FreelancerCard';
import { SlidersHorizontal, Sparkles } from 'lucide-react';

export default function FreelancerGrid({ freelancers, onSelect, onGetFeatured }) {
  const featured = freelancers.filter(f => f.tier === 'elite' || f.featured);
  const standard = freelancers.filter(f => !featured.includes(f));

  if (freelancers.length === 0) {
    return (
      <div style={{
        textAlign: 'center', padding: '80px 24px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
      }}>
        <div style={{
          width: 64, height: 64, borderRadius: 20, background: 'var(--bg-elevated)',
          border: '1px solid var(--border-subtle)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <SlidersHorizontal size={28} color="var(--text-muted)" />
        </div>
        <h3 style={{ fontSize: 20, fontWeight: 700 }}>No creators match your filters</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: 15 }}>Try adjusting your search or clearing filters</p>
      </div>
    );
  }

  return (
    <section className="section" style={{ paddingTop: 20, position: 'relative', zIndex: 1 }}>
      <div className="container">

        {/* Section header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <Sparkles size={18} style={{ color: 'var(--accent-violet)' }} />
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800 }}>
                Featured Creators
              </h2>
            </div>
            <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>
              {freelancers.length} vetted professionals available for hire
            </p>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '6px 14px', borderRadius: 'var(--radius-full)',
              background: 'linear-gradient(135deg, hsla(45,100%,62%,0.15), hsla(30,100%,60%,0.1))',
              border: '1px solid hsla(45,100%,62%,0.3)',
              fontSize: 12, fontWeight: 700, color: 'var(--accent-gold)',
            }}>
              ⚡ ELITE
            </span>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '6px 14px', borderRadius: 'var(--radius-full)',
              background: 'hsla(264,100%,68%,0.1)',
              border: '1px solid hsla(264,100%,68%,0.25)',
              fontSize: 12, fontWeight: 700, color: 'var(--accent-violet)',
            }}>
              ◆ PRO
            </span>
          </div>
        </div>

        {/* Featured grid (elite/featured first, wider) */}
        {featured.length > 0 && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 20,
            marginBottom: 20,
          }}>
            {featured.map((fl, i) => (
              <FreelancerCard key={fl.id} freelancer={fl} index={i} onClick={onSelect} />
            ))}
          </div>
        )}

        {/* Standard grid */}
        {standard.length > 0 && (
          <>
            {featured.length > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '32px 0 20px' }}>
                <div className="divider" style={{ flex: 1, margin: 0 }} />
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', whiteSpace: 'nowrap' }}>
                  Standard Listings
                </span>
                <div className="divider" style={{ flex: 1, margin: 0 }} />
              </div>
            )}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: 16,
            }}>
              {standard.map((fl, i) => (
                <FreelancerCard key={fl.id} freelancer={fl} index={featured.length + i} onClick={onSelect} />
              ))}
            </div>
          </>
        )}

        {/* Upgrade CTA */}
        <div style={{
          marginTop: 48,
          background: 'linear-gradient(135deg, hsla(264,100%,68%,0.08), hsla(188,100%,55%,0.04))',
          border: '1px solid var(--border-glow)',
          borderRadius: 'var(--radius-xl)',
          padding: '32px 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
          flexWrap: 'wrap',
        }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 6 }}>
              Are you a creator? <span className="gradient-text">Get Featured Here</span>
            </h3>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
              Join 200+ elite creators getting consistent client leads from CreatorCut.
            </p>
          </div>
          <button className="btn btn-primary" onClick={onGetFeatured}>
            <Sparkles size={15} />
            View Pricing Plans
          </button>
        </div>

      </div>
    </section>
  );
}
