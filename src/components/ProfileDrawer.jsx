import { X, Star, MapPin, Clock, Zap, ShieldCheck, Play, MessageCircle, ExternalLink, Globe, Award, TrendingUp, Eye, Heart } from 'lucide-react';
import { useState } from 'react';
import { toast } from './Toast';

function StarRating({ rating, size = 14 }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map(i => (
        <Star key={i} size={size}
          fill={i <= Math.round(rating) ? 'var(--accent-gold)' : 'transparent'}
          color={i <= Math.round(rating) ? 'var(--accent-gold)' : 'var(--bg-overlay)'}
        />
      ))}
    </div>
  );
}

export default function ProfileDrawer({ freelancer, onClose, onHire }) {
  const [activePortfolio, setActivePortfolio] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!freelancer) return null;

  const {
    name, title, location, avatar, tier, verified, rating, reviewCount,
    rate, rateUnit, turnaround, tags, portfolio, completedJobs, responseTime,
    bio, languages, services, reviews, software, coverGradient,
    profileViews, leads,
  } = freelancer;

  const tierBadge = {
    elite: { class: 'badge-elite', label: '⚡ ELITE', gradient: 'var(--grad-elite)' },
    pro:   { class: 'badge-pro',   label: '◆ PRO',   gradient: 'var(--grad-primary)' },
    free:  { class: 'badge-free',  label: 'FREE',    gradient: 'none' },
  }[tier] || {};

  const activeThumb = portfolio?.[activePortfolio];

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="drawer" onClick={e => e.stopPropagation()} aria-label={`${name}'s profile`}>

        {/* Sticky Header */}
        <div style={{
          position: 'sticky', top: 0, zIndex: 20,
          background: 'var(--bg-elevated)',
          borderBottom: '1px solid var(--border-subtle)',
          padding: '16px 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src={avatar} alt={name} className="avatar" width={36} height={36} style={{ borderRadius: '50%' }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{title}</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              className="btn btn-icon"
              onClick={() => { setSaved(!saved); toast.success(saved ? 'Removed from saved' : 'Saved to your list!'); }}
              style={{ color: saved ? 'var(--accent-pink)' : undefined }}
            >
              <Heart size={16} fill={saved ? 'var(--accent-pink)' : 'none'} />
            </button>
            <button className="modal-close" onClick={onClose}><X size={16} /></button>
          </div>
        </div>

        {/* Cover / Hero */}
        <div className="profile-header">
          <div className="profile-header-bg" />
          <div style={{ position: 'absolute', inset: 0, background: coverGradient, opacity: 0.4 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--bg-elevated) 0%, transparent 100%)' }} />
        </div>

        {/* Avatar Section */}
        <div style={{ padding: '0 28px', marginTop: -40, marginBottom: 24, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 }}>
          <div className={`avatar-ring${tier === 'elite' ? ' avatar-ring-elite' : ''}`} style={{ width: 84, height: 84, flexShrink: 0 }}>
            <img src={avatar} alt={name} className="avatar" width={80} height={80} />
          </div>
          <div style={{ display: 'flex', gap: 8, paddingBottom: 6 }}>
            <span className={`badge ${tierBadge.class}`}>{tierBadge.label}</span>
            {verified && <span className="badge badge-verified"><ShieldCheck size={11} /> Verified</span>}
          </div>
        </div>

        {/* Main Info */}
        <div style={{ padding: '0 28px 24px' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, marginBottom: 4 }}>{name}</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 12 }}>{title}</p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: 'var(--text-secondary)' }}>
              <MapPin size={13} /> {location}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: 'var(--text-secondary)' }}>
              <Clock size={13} /> {turnaround} delivery
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: 'var(--accent-cyan)' }}>
              <Zap size={13} /> {responseTime} response
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: 'var(--text-secondary)' }}>
              <Globe size={13} /> {languages?.join(', ')}
            </div>
          </div>

          {/* Rating row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <StarRating rating={rating} />
            <span style={{ fontWeight: 800, fontSize: 18, fontFamily: 'var(--font-display)' }}>{rating}</span>
            <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>({reviewCount} reviews · {completedJobs} jobs)</span>
          </div>

          {/* Stats Row */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 1, background: 'var(--border-subtle)',
            borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: 20,
          }}>
            {[
              { label: 'Profile Views', value: profileViews?.toLocaleString(), icon: Eye },
              { label: 'Client Leads', value: leads?.toLocaleString(), icon: TrendingUp },
              { label: 'Jobs Done', value: completedJobs, icon: Award },
            ].map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} style={{ background: 'var(--bg-overlay)', padding: '14px', textAlign: 'center' }}>
                  <Icon size={14} style={{ color: 'var(--accent-violet)', margin: '0 auto 4px' }} />
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20 }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.label}</div>
                </div>
              );
            })}
          </div>

          {/* Bio */}
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 16 }}>{bio}</p>

          {/* Tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
            {tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
          </div>

          {/* Software */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 }}>
            {software?.map(s => (
              <span key={s} style={{
                padding: '4px 12px', borderRadius: 'var(--radius-full)',
                background: 'hsla(188,100%,55%,0.1)', border: '1px solid hsla(188,100%,55%,0.2)',
                fontSize: 12, fontWeight: 600, color: 'var(--accent-cyan)',
              }}>{s}</span>
            ))}
          </div>

          {/* Portfolio */}
          <div style={{ marginBottom: 28 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 14 }}>Portfolio</h3>

            {/* Main preview */}
            <div
              className="video-thumb video-thumb-wide"
              onClick={() => setPlaying(!playing)}
              style={{ marginBottom: 10, borderRadius: 'var(--radius-lg)' }}
            >
              <img
                src={activeThumb?.thumbnail}
                alt={activeThumb?.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div className="video-thumb-overlay">
                <div className="play-icon">
                  <Play size={22} fill="currentColor" style={{ marginLeft: 3 }} />
                </div>
              </div>
              {activeThumb?.views && (
                <div style={{
                  position: 'absolute', bottom: 10, left: 10,
                  background: 'hsla(226,25%,6%,0.8)', backdropFilter: 'blur(8px)',
                  borderRadius: 'var(--radius-full)', padding: '4px 10px',
                  fontSize: 11, fontWeight: 700, color: 'var(--text-primary)',
                }}>
                  👁 {activeThumb.views} views
                </div>
              )}
            </div>

            {/* Thumbnails strip */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
              {portfolio?.map((item, i) => (
                <div
                  key={item.id}
                  onClick={() => setActivePortfolio(i)}
                  style={{
                    borderRadius: 'var(--radius-md)', overflow: 'hidden', cursor: 'pointer',
                    border: `2px solid ${i === activePortfolio ? 'var(--accent-violet)' : 'transparent'}`,
                    transition: 'var(--transition)', aspectRatio: '16/9',
                    boxShadow: i === activePortfolio ? 'var(--glow-violet)' : 'none',
                  }}
                >
                  <img src={item.thumbnail} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div style={{ marginBottom: 28 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 14 }}>Services & Pricing</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {services?.map((service, i) => (
                <div key={i} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  gap: 12, padding: '14px 16px',
                  background: 'var(--bg-overlay)', borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{service.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{service.desc}</div>
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18,
                    color: 'var(--text-primary)', whiteSpace: 'nowrap',
                  }}>
                    ${service.price}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          {reviews?.length > 0 && (
            <div style={{ marginBottom: 28 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 14 }}>
                Client Reviews
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {reviews.map((review, i) => (
                  <div key={i} style={{
                    padding: '16px', background: 'var(--bg-overlay)',
                    borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                      <img src={review.avatar} alt={review.author} className="avatar" width={32} height={32} />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{review.author}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{review.role}</div>
                      </div>
                      <div style={{ marginLeft: 'auto' }}>
                        <StarRating rating={review.rating} size={12} />
                      </div>
                    </div>
                    <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, fontStyle: 'italic' }}>
                      "{review.text}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => {
              toast.success(`Message sent to ${name}! They'll respond within ${responseTime}.`);
              onClose();
            }}>
              <MessageCircle size={16} />
              Send Message
            </button>
            <button className="btn btn-elite" style={{ flex: 1, justifyContent: 'center' }} onClick={onHire}>
              <Zap size={16} />
              Hire Now — ${rate}{rateUnit}
            </button>
          </div>
        </div>

      </aside>
    </div>
  );
}
