import { X, Briefcase, Users, Clock, DollarSign, Zap, ChevronRight, Star, Filter, Search } from 'lucide-react';
import { useState } from 'react';
import { JOBS } from '../data/jobs';
import PostJobModal from './PostJobModal';
import { toast } from './Toast';

export default function JobBoard({ niche }) {
  const [showPostJob, setShowPostJob] = useState(false);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');

  const filtered = JOBS
    .filter(j => j.niche === niche || niche === 'all')
    .filter(j => !search || j.title.toLowerCase().includes(search.toLowerCase()) || j.company.toLowerCase().includes(search.toLowerCase()))
    .filter(j => typeFilter === 'All' || j.type === typeFilter);

  if (showPostJob) return <PostJobModal onClose={() => setShowPostJob(false)} />;

  return (
    <section className="section" style={{ paddingTop: 20, position: 'relative', zIndex: 1 }}>
      <div className="container">

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, marginBottom: 6 }}>
              Live Job Board
            </h2>
            <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>
              {filtered.length} open positions from verified brands & agencies
            </p>
          </div>
          <button className="btn btn-hot" onClick={() => setShowPostJob(true)}>
            <Briefcase size={15} />
            Post a Job
            <span style={{
              background: 'rgba(0,0,0,0.2)', fontSize: 11, fontWeight: 700,
              padding: '2px 8px', borderRadius: 20,
            }}>From $49</span>
          </button>
        </div>

        {/* Search + Filter */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: '1 1 240px' }}>
            <Search size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              className="form-input"
              placeholder="Search jobs..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: 40 }}
            />
          </div>
          <div className="tabs">
            {['All', 'Project', 'Long-term', 'Ongoing'].map(type => (
              <button
                key={type}
                className={`tab-btn${typeFilter === type ? ' active' : ''}`}
                onClick={() => setTypeFilter(type)}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Job Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 24px', color: 'var(--text-muted)' }}>
              No jobs match your filters. <button className="btn btn-ghost btn-sm" onClick={() => { setSearch(''); setTypeFilter('All'); }}>Clear filters</button>
            </div>
          ) : (
            filtered.map(job => (
              <JobCard key={job.id} job={job} onSelect={setSelected} />
            ))
          )}
        </div>

        {/* Post Job CTA */}
        <div style={{
          marginTop: 40,
          background: 'linear-gradient(135deg, hsla(322,100%,68%,0.08), hsla(264,100%,68%,0.04))',
          border: '1px solid hsla(322,100%,68%,0.25)',
          borderRadius: 'var(--radius-xl)', padding: '32px 40px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap',
        }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 6 }}>
              Looking for the perfect creator?
            </h3>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
              Post your job and get applications from 200+ vetted creators within hours.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-secondary" onClick={() => setShowPostJob(true)}>Standard — $49</button>
            <button className="btn btn-hot" onClick={() => setShowPostJob(true)}>
              <Zap size={14} /> Featured — $99
            </button>
          </div>
        </div>

      </div>

      {/* Job Detail Modal */}
      {selected && <JobDetailModal job={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

function JobCard({ job, onSelect }) {
  return (
    <article
      className={`job-card glass glass-hover`}
      onClick={() => onSelect(job)}
      style={{ paddingLeft: job.featured ? 28 : 24 }}
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onSelect(job)}
    >
      {job.featured && <div className="job-featured-bar" />}

      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        {/* Company Logo */}
        <img src={job.logo} alt={job.company} className="avatar" width={44} height={44}
          style={{ borderRadius: 10, border: '1px solid var(--border-subtle)', flexShrink: 0 }} />

        {/* Job Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>{job.title}</h3>
            {job.featured && (
              <span style={{
                background: 'var(--grad-hot)', color: 'white',
                fontSize: 10, fontWeight: 700, padding: '2px 8px',
                borderRadius: 'var(--radius-full)', letterSpacing: '0.05em',
              }}>FEATURED</span>
            )}
          </div>

          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 10 }}>
            {job.company} · Posted {job.postedAt}
          </div>

          {/* Skills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
            {job.skills.map(s => (
              <span key={s} className="tag" style={{ fontSize: 11, padding: '3px 9px' }}>{s}</span>
            ))}
          </div>

          {/* Meta row */}
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--text-secondary)' }}>
              <DollarSign size={12} /> {job.budget}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--text-secondary)' }}>
              <Clock size={12} /> {job.deadline}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--accent-cyan)' }}>
              <Users size={12} /> {job.applicants} applicants
            </div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 4,
              padding: '2px 10px', borderRadius: 'var(--radius-full)',
              background: 'hsla(188,100%,55%,0.1)',
              border: '1px solid hsla(188,100%,55%,0.2)',
              fontSize: 11, fontWeight: 600, color: 'var(--accent-cyan)',
            }}>
              {job.type}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', flexShrink: 0 }}>
          <span style={{ fontSize: 12 }}>View</span>
          <ChevronRight size={14} />
        </div>
      </div>
    </article>
  );
}

function JobDetailModal({ job, onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box modal-box-lg" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src={job.logo} alt={job.company} className="avatar" width={40} height={40} style={{ borderRadius: 10, border: '1px solid var(--border-subtle)' }} />
            <div>
              <div className="modal-title" style={{ fontSize: 17 }}>{job.title}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{job.company} · Posted {job.postedAt}</div>
            </div>
          </div>
          <button className="modal-close" onClick={onClose}><X size={16} /></button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, background: 'var(--border-subtle)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
            {[
              { label: 'Budget', value: job.budget, icon: DollarSign },
              { label: 'Deadline', value: job.deadline, icon: Clock },
              { label: 'Applicants', value: job.applicants, icon: Users },
            ].map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} style={{ background: 'var(--bg-overlay)', padding: '14px', textAlign: 'center' }}>
                  <Icon size={14} style={{ color: 'var(--accent-violet)', margin: '0 auto 4px' }} />
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.label}</div>
                </div>
              );
            })}
          </div>

          {/* Description */}
          <div>
            <h4 style={{ fontWeight: 700, marginBottom: 10 }}>About This Job</h4>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{job.description}</p>
          </div>

          {/* Requirements */}
          <div>
            <h4 style={{ fontWeight: 700, marginBottom: 10 }}>Requirements</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {job.requirements.map((req, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--text-secondary)' }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-violet)', flexShrink: 0 }} />
                  {req}
                </li>
              ))}
            </ul>
          </div>

          {/* Skills */}
          <div>
            <h4 style={{ fontWeight: 700, marginBottom: 10 }}>Skills Required</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {job.skills.map(s => <span key={s} className="tag">{s}</span>)}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
          <button className="btn btn-primary" onClick={() => { toast.success('Application submitted! The client will be in touch.'); onClose(); }}>
            <Zap size={14} /> Apply Now
          </button>
        </div>
      </div>
    </div>
  );
}
