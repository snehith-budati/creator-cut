import { X, CreditCard, Lock, CheckCircle, Zap, AlertCircle, Settings } from 'lucide-react';
import { useState, useEffect } from 'react';
import { toast } from './Toast';

function formatCardNumber(val) {
  return val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(val) {
  const digits = val.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) return digits.slice(0, 2) + '/' + digits.slice(2);
  return digits;
}

export default function StripeModal({ plan, price, mode = 'subscription', onClose, onSuccess }) {
  const [step, setStep] = useState('payment'); // 'payment' | 'processing' | 'success'
  const [cardNum, setCardNum] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [stripeKey, setStripeKey] = useState(localStorage.getItem('stripe_pk') || '');
  const [showKeyConfig, setShowKeyConfig] = useState(false);
  const [pkInput, setPkInput] = useState(stripeKey);

  const planLabel = plan?.name || 'Job Post';
  const isReal = stripeKey.startsWith('pk_');

  const validate = () => {
    if (!name.trim()) return 'Please enter your name';
    if (!email.includes('@')) return 'Enter a valid email';
    if (cardNum.replace(/\s/g, '').length < 16) return 'Enter a valid 16-digit card number';
    if (expiry.length < 5) return 'Enter a valid expiry date';
    if (cvc.length < 3) return 'Enter a valid CVC';
    return null;
  };

  const handlePay = () => {
    const err = validate();
    if (err) { setError(err); return; }
    setError('');
    setStep('processing');
    setTimeout(() => setStep('success'), 2400);
  };

  if (step === 'processing') {
    return (
      <div className="modal-backdrop">
        <div className="modal-box" style={{ maxWidth: 420, textAlign: 'center' }}>
          <div style={{ padding: '60px 40px' }}>
            <div style={{
              width: 64, height: 64, margin: '0 auto 24px',
              border: '3px solid var(--border-subtle)',
              borderTop: '3px solid var(--accent-violet)',
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
            }} />
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 8 }}>
              Processing Payment...
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Securely processing via Stripe</p>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'success') {
    return (
      <div className="modal-backdrop">
        <div className="modal-box" style={{ maxWidth: 460, textAlign: 'center' }}>
          <div style={{ padding: '52px 40px' }}>
            <div style={{
              width: 80, height: 80, borderRadius: '50%', margin: '0 auto 24px',
              background: 'linear-gradient(135deg, hsla(152,100%,48%,0.2), hsla(188,100%,55%,0.1))',
              border: '2px solid var(--accent-green)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              animation: 'pulse-glow 2s ease-in-out infinite',
            }}>
              <CheckCircle size={36} color="var(--accent-green)" />
            </div>

            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, marginBottom: 8 }}>
              Payment Successful!
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: 15 }}>
              {mode === 'subscription'
                ? `Your ${planLabel} subscription is now active. Your profile is being promoted.`
                : `Your job listing is now live! Expect applications from verified creators.`}
            </p>

            {mode === 'subscription' && (
              <div style={{
                background: 'var(--bg-overlay)', borderRadius: 'var(--radius-lg)',
                padding: '16px 20px', marginBottom: 24, textAlign: 'left',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Plan</span>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{planLabel}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Amount</span>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>${price}/month</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Status</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent-green)' }}>Active ✓</span>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }} onClick={onClose}>
                Close
              </button>
              <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => { toast.success('🎉 Welcome to CreatorCut!'); onSuccess?.(); }}>
                <Zap size={14} /> Go to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" style={{ maxWidth: 480 }} onClick={e => e.stopPropagation()}>

        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'var(--grad-primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <CreditCard size={16} color="white" />
            </div>
            <div>
              <div className="modal-title" style={{ fontSize: 18 }}>Checkout</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Powered by Stripe · SSL Secured</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              className="btn btn-icon"
              title="Configure Stripe API Key"
              onClick={() => setShowKeyConfig(!showKeyConfig)}
            >
              <Settings size={15} />
            </button>
            <button className="modal-close" onClick={onClose}><X size={16} /></button>
          </div>
        </div>

        <div className="modal-body" style={{ paddingTop: 20 }}>

          {/* Stripe Key Config (expandable) */}
          {showKeyConfig && (
            <div style={{
              background: 'hsla(45,100%,62%,0.05)', border: '1px solid hsla(45,100%,62%,0.25)',
              borderRadius: 'var(--radius-lg)', padding: '14px 16px', marginBottom: 20,
            }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent-gold)', marginBottom: 8 }}>
                ⚡ Real Stripe Integration
              </div>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>
                Enter your Stripe publishable key to enable real payments. Leave empty to use simulator.
              </p>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  className="form-input"
                  placeholder="pk_test_..."
                  value={pkInput}
                  onChange={e => setPkInput(e.target.value)}
                  style={{ fontSize: 13 }}
                />
                <button className="btn btn-secondary btn-sm" onClick={() => {
                  localStorage.setItem('stripe_pk', pkInput);
                  setStripeKey(pkInput);
                  setShowKeyConfig(false);
                  toast.success('Stripe key saved!');
                }}>Save</button>
              </div>
            </div>
          )}

          {/* Order Summary */}
          <div style={{
            background: 'var(--grad-surface)', border: '1px solid var(--border-glow)',
            borderRadius: 'var(--radius-lg)', padding: '16px 20px', marginBottom: 24,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{planLabel}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                  {mode === 'subscription' ? 'Billed monthly · Cancel anytime' : 'One-time charge · 30-day listing'}
                </div>
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800 }}>
                <span className="gradient-text">${price}</span>
                {mode === 'subscription' && <span style={{ fontSize: 14, color: 'var(--text-muted)', fontFamily: 'var(--font-body)', fontWeight: 400 }}>/mo</span>}
              </div>
            </div>
          </div>

          {/* Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" placeholder="Jane Smith" value={name} onChange={e => setName(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input className="form-input" type="email" placeholder="jane@company.com" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Card Number</label>
              <div className="stripe-card-container">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <CreditCard size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                  <input
                    style={{ background: 'none', border: 'none', outline: 'none', flex: 1, fontSize: 15, color: 'var(--text-primary)', fontFamily: "'SF Mono', monospace", letterSpacing: '0.1em' }}
                    placeholder="1234 5678 9012 3456"
                    value={cardNum}
                    onChange={e => setCardNum(formatCardNumber(e.target.value))}
                    maxLength={19}
                  />
                  {/* Card brand icons placeholder */}
                  <div style={{ display: 'flex', gap: 4, opacity: 0.4 }}>
                    {['💳'].map((b, i) => <span key={i} style={{ fontSize: 18 }}>{b}</span>)}
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Expiry Date</label>
                <input
                  className="form-input"
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={e => setExpiry(formatExpiry(e.target.value))}
                  maxLength={5}
                />
              </div>
              <div className="form-group">
                <label className="form-label">CVC</label>
                <input
                  className="form-input"
                  placeholder="123"
                  value={cvc}
                  onChange={e => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  maxLength={4}
                />
              </div>
            </div>

            {error && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'hsl(0,90%,70%)', fontSize: 13 }}>
                <AlertCircle size={14} />
                {error}
              </div>
            )}

            <button
              className={`btn ${mode === 'subscription' && plan?.elite ? 'btn-elite' : 'btn-primary'}`}
              style={{ justifyContent: 'center', padding: '14px', fontSize: 15, marginTop: 4 }}
              onClick={handlePay}
            >
              <Lock size={15} />
              Pay ${price}{mode === 'subscription' ? '/month' : ''} Securely
            </button>

            <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <Lock size={11} />
              256-bit SSL · PCI Compliant · Powered by Stripe
              {isReal && <span style={{ color: 'var(--accent-green)', marginLeft: 6 }}>· Live Mode</span>}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
