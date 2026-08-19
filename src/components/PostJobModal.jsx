import { X, Briefcase, DollarSign, Calendar, Tag, Zap, ChevronRight, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import StripeModal from './StripeModal';
import { toast } from './Toast';

const STEPS = ['Job Details', 'Choose Plan', 'Payment'];

const JOB_PLANS = [
  {
    id: 'standard',
    name: 'Standard Listing',
    price: 49,
    duration: '30 days',
    features: ['Listed in job board', 'Email to matched creators', 'Applicant tracking', 'Standard placement'],
    gradient: 'none',
    hot: false,
  },
  {
    id: 'featured',
    name: 'Featured Listing',
    price: 99,
    duration: '30 days',
    features: ['TOP of job board', 'Push notification to all creators', 'Priority matching', 'Featured badge', 'Homepage spotlight', '2× more applicants on avg'],
    gradient: 'var(--grad-hot)',
    hot: true,
  },
];

export default function PostJobModal({ onClose }) {
  const [step, setStep] = useState(0);
  const [plan, setPlan] = useState(null);
  const [showStripe, setShowStripe] = useState(false);
  const [form, setForm] = useState({
    title: '', company: '', budget: '', budgetType: 'fixed',
    deadline: '', skills: '', description: '', requirements: '',
    niche: 'video', type: 'Project',
  });

  const updateForm = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const canNextStep0 = form.title && form.company && form.description;

  if (showStripe && plan) {
    return (
      <StripeModal
        plan={{ name: plan.name }}
        price={plan.price}
        mode="job"
        onClose={() => setShowStripe(false)}
        onSuccess={() => { toast.success('🎉 Job listing is now live!'); onClose(); }}
      />
    );
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box modal-box-lg" onClick={e => e.stopPropagation()}>

        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'var(--grad-hot)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Briefcase size={16} color="white" />
            </div>
            <div>
              <div className="modal-title" style={{ fontSize: 18 }}>Post a Job</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Reach 200+ vetted creators instantly</div>
            </div>
          </div>
          <button className="modal-close" onClick={onClose}><X size={16} /></button>
        </div>

        {/* Step Progress */}
        <div style={{ padding: '16px 32px 0' }}>
          <div style={{ display: 'flex', gap: 0, position: 'relative' }}>
            <div style={{
              position: 'absolute', top: 14, left: 0, right: 0, height: 2,
              background: 'var(--border-subtle)',
            }} />
            <div style={{
              position: 'absolute', top: 14, left: 0, height: 2,
              background: 'var(--grad-primary)',
              width: `${(step / (STEPS.length - 1)) * 100}%`,
              transition: 'width 0.4s ease',
            }} />
            {STEPS.map((s, i) => (
              <div key={s} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, position: 'relative' }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: i <= step ? 'var(--grad-primary)' : 'var(--bg-overlay)',
                  border: `2px solid ${i <= step ? 'transparent' : 'var(--border-subtle)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.3s ease', zIndex: 1,
                  color: i <= step ? 'white' : 'var(--text-muted)',
                  fontSize: 12, fontWeight: 700,
                }}>
                  {i < step ? <CheckCircle size={14} /> : i + 1}
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, color: i === step ? 'var(--text-primary)' : 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                  {s}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="modal-body" style={{ paddingTop: 24 }}>

          {/* Step 0: Job Details */}
          {step === 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div className="form-group">
                  <label className="form-label">Job Title *</label>
                  <input className="form-input" placeholder="e.g. TikTok Video Editor for DTC Brand" value={form.title} onChange={e => updateForm('title', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Company Name *</label>
                  <input className="form-input" placeholder="Your company or brand name" value={form.company} onChange={e => updateForm('company', e.target.value)} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div className="form-group">
                  <label className="form-label">Niche</label>
                  <select className="form-select" value={form.niche} onChange={e => updateForm('niche', e.target.value)}>
                    <option value="video">🎬 Video Editors</option>
                    <option value="web">🌐 Web Designers</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Job Type</label>
                  <select className="form-select" value={form.type} onChange={e => updateForm('type', e.target.value)}>
                    <option value="Project">One-time Project</option>
                    <option value="Long-term">Long-term / Retainer</option>
                    <option value="Ongoing">Ongoing / Part-time</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div className="form-group">
                  <label className="form-label">Budget</label>
                  <input className="form-input" placeholder="e.g. $500–$1,000/month or $2,000 fixed" value={form.budget} onChange={e => updateForm('budget', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Timeline / Deadline</label>
                  <input className="form-input" placeholder="e.g. 2 weeks, 3 videos/week, ASAP" value={form.deadline} onChange={e => updateForm('deadline', e.target.value)} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Required Skills</label>
                <input className="form-input" placeholder="e.g. CapCut Pro, TikTok Ads, UGC Editing (comma separated)" value={form.skills} onChange={e => updateForm('skills', e.target.value)} />
              </div>

              <div className="form-group">
                <label className="form-label">Job Description *</label>
                <textarea className="form-textarea" placeholder="Describe the role, what you need, and what an ideal candidate looks like..." value={form.description} onChange={e => updateForm('description', e.target.value)} style={{ minHeight: 120 }} />
              </div>

              <div className="form-group">
                <label className="form-label">Key Requirements</label>
                <textarea className="form-textarea" placeholder="Bullet-point requirements (one per line)..." value={form.requirements} onChange={e => updateForm('requirements', e.target.value)} style={{ minHeight: 80 }} />
              </div>
            </div>
          )}

          {/* Step 1: Choose Plan */}
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 8 }}>
                Choose how you'd like your job to appear in the CreatorCut directory.
              </p>

              {JOB_PLANS.map(p => (
                <div
                  key={p.id}
                  onClick={() => setPlan(p)}
                  style={{
                    borderRadius: 'var(--radius-lg)',
                    border: `2px solid ${plan?.id === p.id
                      ? (p.hot ? 'var(--accent-pink)' : 'var(--accent-violet)')
                      : 'var(--border-card)'}`,
                    padding: '20px 24px',
                    cursor: 'pointer',
                    transition: 'var(--transition)',
                    background: plan?.id === p.id
                      ? (p.hot ? 'hsla(322,100%,68%,0.06)' : 'hsla(264,100%,68%,0.06)')
                      : 'var(--bg-card)',
                    display: 'flex', gap: 16, alignItems: 'flex-start',
                  }}
                >
                  <div style={{
                    width: 22, height: 22, borderRadius: '50%',
                    border: `2px solid ${plan?.id === p.id ? (p.hot ? 'var(--accent-pink)' : 'var(--accent-violet)') : 'var(--border-subtle)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2,
                  }}>
                    {plan?.id === p.id && <div style={{ width: 10, height: 10, borderRadius: '50%', background: p.hot ? 'var(--accent-pink)' : 'var(--accent-violet)' }} />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontWeight: 700, fontSize: 16 }}>{p.name}</span>
                        {p.hot && (
                          <span style={{
                            background: 'var(--grad-hot)', color: 'white',
                            fontSize: 10, fontWeight: 700, padding: '2px 8px',
                            borderRadius: 'var(--radius-full)',
                          }}>RECOMMENDED</span>
                        )}
                      </div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800 }}>
                        <span className={p.hot ? 'gradient-text-hot' : 'gradient-text'}>${p.price}</span>
                        <span style={{ fontSize: 13, color: 'var(--text-muted)', fontFamily: 'var(--font-body)', fontWeight: 400 }}>/{p.duration}</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {p.features.map(f => (
                        <span key={f} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-secondary)' }}>
                          <CheckCircle size={11} color={p.hot ? 'var(--accent-pink)' : 'var(--accent-violet)'} />
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Footer Navigation */}
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={() => step > 0 ? setStep(s => s - 1) : onClose()}>
            {step === 0 ? 'Cancel' : '← Back'}
          </button>
          <button
            className="btn btn-primary"
            disabled={step === 0 ? !canNextStep0 : step === 1 && !plan}
            style={{ opacity: (step === 0 ? !canNextStep0 : step === 1 && !plan) ? 0.5 : 1 }}
            onClick={() => {
              if (step < STEPS.length - 1) {
                setStep(s => s + 1);
              } else {
                setShowStripe(true);
              }
            }}
          >
            {step === STEPS.length - 2 ? (
              <>Continue to Payment <ChevronRight size={14} /></>
            ) : step === STEPS.length - 1 ? (
              <><Zap size={14} /> Pay ${plan?.price} & Post Job</>
            ) : (
              <>Next <ChevronRight size={14} /></>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
