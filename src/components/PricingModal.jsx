import { X, Check, Zap, Star, Shield, TrendingUp, Users, Sparkles, Crown } from 'lucide-react';
import { useState } from 'react';
import StripeModal from './StripeModal';

const PLANS = [
  {
    id: 'free',
    name: 'Free Listing',
    price: 0,
    period: 'forever',
    badge: null,
    description: 'Basic directory listing to get started',
    color: 'var(--text-muted)',
    features: [
      { text: 'Basic profile listing', included: true },
      { text: 'Up to 2 portfolio items', included: true },
      { text: 'Standard grid placement', included: true },
      { text: 'Pro badge', included: false },
      { text: 'Priority search ranking', included: false },
      { text: 'Client lead notifications', included: false },
      { text: 'Direct booking link', included: false },
      { text: 'Featured homepage spotlight', included: false },
    ],
    cta: 'Start Free',
    gradient: 'none',
  },
  {
    id: 'pro',
    name: 'Pro Spotlight',
    price: 29,
    period: '/month',
    badge: 'Most Popular',
    description: 'For creators ready to grow their client base',
    color: 'var(--accent-violet)',
    popular: true,
    features: [
      { text: 'Top grid placement', included: true },
      { text: 'Unlimited portfolio videos', included: true },
      { text: 'Pro Verified Badge', included: true },
      { text: 'Priority search ranking', included: true },
      { text: 'Client lead notifications (email)', included: true },
      { text: 'Profile analytics dashboard', included: true },
      { text: 'Direct booking link', included: false },
      { text: 'Featured homepage spotlight', included: false },
    ],
    cta: 'Get Pro — $29/mo',
    gradient: 'var(--grad-primary)',
  },
  {
    id: 'elite',
    name: 'Elite Premier',
    price: 79,
    period: '/month',
    badge: 'Best Results',
    description: 'For elite creators who want maximum exposure',
    color: 'var(--accent-gold)',
    elite: true,
    features: [
      { text: 'Top grid placement', included: true },
      { text: 'Unlimited portfolio videos', included: true },
      { text: 'Elite Verified Badge + Crown', included: true },
      { text: '#1 priority search ranking', included: true },
      { text: 'Real-time lead notifications', included: true },
      { text: 'Full analytics + lead history', included: true },
      { text: 'Direct booking link (Calendly/Cal)', included: true },
      { text: 'Featured homepage spotlight banner', included: true },
    ],
    cta: 'Get Elite — $79/mo',
    gradient: 'var(--grad-elite)',
  },
];

export default function PricingModal({ onClose }) {
  const [billing, setBilling] = useState('monthly');
  const [selectedPlan, setSelectedPlan] = useState(null);

  const getPrice = (plan) => {
    if (plan.price === 0) return 0;
    return billing === 'annual' ? Math.round(plan.price * 0.75) : plan.price;
  };

  if (selectedPlan) {
    return (
      <StripeModal
        plan={selectedPlan}
        price={getPrice(selectedPlan)}
        mode="subscription"
        onClose={() => setSelectedPlan(null)}
        onSuccess={onClose}
      />
    );
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box modal-box-xl" onClick={e => e.stopPropagation()}>

        <div className="modal-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <Sparkles size={18} style={{ color: 'var(--accent-violet)' }} />
              <span className="modal-title">Get Featured on CreatorCut</span>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              Join 200+ elite creators getting consistent inbound leads every month
            </p>
          </div>
          <button className="modal-close" onClick={onClose}><X size={16} /></button>
        </div>

        <div className="modal-body">

          {/* Social Proof */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            background: 'hsla(264,100%,68%,0.06)', border: '1px solid var(--border-glow)',
            borderRadius: 'var(--radius-lg)', padding: '14px 20px', marginBottom: 28,
          }}>
            <div style={{ display: 'flex' }}>
              {['Aria', 'Kofi', 'Zara', 'Jin'].map(name => (
                <img key={name} src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${name}&backgroundColor=b6e3f4`}
                  alt={name} className="avatar" width={28} height={28}
                  style={{ borderRadius: '50%', marginLeft: -8, border: '2px solid var(--bg-elevated)' }} />
              ))}
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              <strong style={{ color: 'var(--text-primary)' }}>47 creators</strong> joined this month · Average{' '}
              <strong style={{ color: 'var(--accent-cyan)' }}>12 inbound leads/month</strong> on Elite plan
            </div>
          </div>

          {/* Billing Toggle */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 32, gap: 8, alignItems: 'center' }}>
            <div className="tabs" style={{ gap: 4 }}>
              <button className={`tab-btn${billing === 'monthly' ? ' active' : ''}`} onClick={() => setBilling('monthly')}>
                Monthly
              </button>
              <button className={`tab-btn${billing === 'annual' ? ' active' : ''}`} onClick={() => setBilling('annual')}>
                Annual
              </button>
            </div>
            {billing === 'annual' && (
              <span style={{
                background: 'linear-gradient(135deg, hsla(152,100%,48%,0.2), hsla(188,100%,55%,0.15))',
                border: '1px solid hsla(152,100%,48%,0.3)',
                color: 'var(--accent-green)', fontSize: 12, fontWeight: 700,
                padding: '4px 12px', borderRadius: 'var(--radius-full)',
              }}>
                Save 25%
              </span>
            )}
          </div>

          {/* Pricing Cards */}
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {PLANS.map(plan => (
              <div
                key={plan.id}
                className={`pricing-card glass${plan.popular ? ' pricing-card-popular' : ''}${plan.elite ? ' pricing-card-elite' : ''}`}
                style={{
                  border: `1px solid ${plan.popular ? 'var(--accent-violet)' : plan.elite ? 'var(--accent-gold)' : 'var(--border-card)'}`,
                }}
              >
                {/* Plan Header */}
                <div>
                  {plan.badge && (
                    <span style={{
                      display: 'inline-block', marginBottom: 12,
                      padding: '4px 12px', borderRadius: 'var(--radius-full)',
                      background: plan.popular ? 'var(--grad-primary)' : 'var(--grad-elite)',
                      fontSize: 11, fontWeight: 700, color: plan.elite ? 'hsl(30,50%,10%)' : 'white',
                    }}>
                      {plan.elite ? <Crown size={10} style={{ display: 'inline', marginRight: 4 }} /> : null}
                      {plan.badge}
                    </span>
                  )}
                  <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{plan.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>{plan.description}</div>

                  <div className="pricing-price">
                    {plan.price === 0 ? (
                      <span>Free</span>
                    ) : (
                      <>
                        <span className={plan.popular ? 'gradient-text' : plan.elite ? 'gradient-text-elite' : ''}>
                          ${getPrice(plan)}
                        </span>
                        <span style={{ fontSize: 16, fontWeight: 400, color: 'var(--text-muted)' }}>/mo</span>
                      </>
                    )}
                  </div>

                  {billing === 'annual' && plan.price > 0 && (
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                      Billed ${getPrice(plan) * 12}/year
                    </div>
                  )}
                </div>

                {/* Features */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                  {plan.features.map((feat, i) => (
                    <div key={i} className="pricing-feature">
                      {feat.included
                        ? <Check size={14} className="pricing-check" />
                        : <X size={14} className="pricing-cross" />
                      }
                      <span style={{ color: feat.included ? 'var(--text-secondary)' : 'var(--text-muted)', textDecoration: feat.included ? 'none' : 'none' }}>
                        {feat.text}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <button
                  className={`btn w-full ${plan.price === 0 ? 'btn-secondary' : plan.elite ? 'btn-elite' : 'btn-primary'}`}
                  style={{ justifyContent: 'center' }}
                  onClick={() => plan.price > 0 ? setSelectedPlan(plan) : onClose()}
                >
                  {plan.price > 0 && <Zap size={14} />}
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>

          {/* Guarantee */}
          <div style={{ textAlign: 'center', marginTop: 24, fontSize: 13, color: 'var(--text-muted)' }}>
            <Shield size={13} style={{ display: 'inline', marginRight: 6, color: 'var(--accent-green)' }} />
            30-day money-back guarantee · Cancel anytime · No contracts
          </div>

        </div>
      </div>
    </div>
  );
}
