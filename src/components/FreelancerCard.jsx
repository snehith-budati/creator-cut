import { Star, MapPin, Clock, Zap, ShieldCheck, Eye, Play, MessageCircle } from 'lucide-react';

function StarRating({ rating }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map(i => (
        <Star key={i} size={12} className={i <= Math.round(rating) ? 'star-filled' : 'star-empty'}
          fill={i <= Math.round(rating) ? 'var(--accent-gold)' : 'transparent'}
          color={i <= Math.round(rating) ? 'var(--accent-gold)' : 'var(--bg-overlay)'}
        />
      ))}
    </div>
  );
}

export default function FreelancerCard({ freelancer, index, onClick }) {
  const { name, title, location, avatar, tier, verified, rating, reviewCount, rate, rateUnit,
    turnaround, tags, portfolio, completedJobs, responseTime, coverGradient } = freelancer;

  const tierColors = {
    elite: { bar: 'card-tier-bar-elite', badge: 'badge-elite', label: '⚡ ELITE' },
    pro:   { bar: 'card-tier-bar-pro',   badge: 'badge-pro',   label: '◆ PRO' },
    free:  { bar: 'card-tier-bar-free',  badge: 'badge-free',  label: 'FREE' },
  };
  const tierInfo = tierColors[tier] || tierColors.free;

  const previewThumb = portfolio?.[0]?.thumbnail;

  return (
    <article
      className="freelancer-card glass glass-hover"
      onClick={() => onClick(freelancer)}
      style={{ animationDelay: `${(index % 8) * 0.07}s`, cursor: 'pointer' }}
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick(freelancer)}
      aria-label={`View ${name}'s profile`}
    >
      {/* Tier top bar */}
      <div className={`card-tier-bar ${tierInfo.bar}`} />

      {/* Thumbnail */}
      <div className="card-thumbnail" style={{ height: 180 }}>
        {previewThumb ? (
          <img src={previewThumb} alt={`${name} portfolio`} className="card-thumbnail-inner" loading="lazy" />
        ) : (
          <div style={{ width: '100%', height: '100%', background: coverGradient, opacity: 0.6 }} />
        )}
        {/* Play overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, hsla(226,30%,4%,0.75) 0%, transparent 60%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: 0, transition: 'var(--transition)',
        }} className="thumb-overlay">
          <div className="play-icon">
            <Play size={20} fill="currentColor" style={{ marginLeft: 2 }} />
          </div>
        </div>

        {/* Tier badge on thumbnail */}
        <div style={{ position: 'absolute', top: 10, left: 10 }}>
          <span className={`badge ${tierInfo.badge}`}>{tierInfo.label}</span>
        </div>

        {/* Turnaround pill */}
        <div style={{ position: 'absolute', top: 10, right: 10 }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 4,
            background: 'hsla(226,25%,6%,0.85)', backdropFilter: 'blur(10px)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-full)', padding: '4px 10px',
            fontSize: 11, fontWeight: 600, color: 'var(--accent-green)',
          }}>
            <Clock size={10} />
            {turnaround}
          </span>
        </div>
      </div>

      <div className="card-body">
        {/* Avatar + Name Row */}
        <div className="card-avatar-row">
          <div className={`avatar-ring${tier === 'elite' ? ' avatar-ring-elite' : ''}`} style={{ flexShrink: 0 }}>
            <img src={avatar} alt={name} className="avatar" width={46} height={46} />
          </div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span className="card-name">{name}</span>
              {verified && <ShieldCheck size={14} color="var(--accent-cyan)" />}
            </div>
            <div className="card-title">{title}</div>
          </div>
        </div>

        {/* Rating + Location */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <StarRating rating={rating} />
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>{rating}</span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>({reviewCount})</span>
          </div>
          <div className="card-location">
            <MapPin size={11} />
            {location}
          </div>
        </div>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {tags.slice(0, 3).map(tag => (
            <span key={tag} className="tag" style={{ fontSize: 11, padding: '3px 9px' }}>{tag}</span>
          ))}
          {tags.length > 3 && (
            <span className="tag" style={{ fontSize: 11, padding: '3px 9px', color: 'var(--text-muted)' }}>+{tags.length - 3}</span>
          )}
        </div>

        {/* Rate + Jobs */}
        <div className="card-meta-row">
          <div>
            <div className="card-rate">
              ${rate}<small>{rateUnit}</small>
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>
              {completedJobs} jobs completed
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-cyan)' }}>
              <Zap size={11} style={{ display: 'inline', verticalAlign: 'middle' }} /> {responseTime}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>response</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="card-actions">
          <button
            className="btn btn-secondary btn-sm"
            style={{ flex: 1, justifyContent: 'center' }}
            onClick={e => { e.stopPropagation(); onClick(freelancer); }}
          >
            <Eye size={13} /> View Profile
          </button>
          <button
            className="btn btn-primary btn-sm"
            style={{ flex: 1, justifyContent: 'center' }}
            onClick={e => { e.stopPropagation(); onClick(freelancer); }}
          >
            <MessageCircle size={13} /> Hire Now
          </button>
        </div>
      </div>

      <style>{`
        .freelancer-card:hover .thumb-overlay { opacity: 1 !important; }
      `}</style>
    </article>
  );
}
