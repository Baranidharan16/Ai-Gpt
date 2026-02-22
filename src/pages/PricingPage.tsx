import React from 'react';
import { Check, Zap, Shield, Crown } from 'lucide-react';
import { clsx } from 'clsx';

const PricingPage = () => {
    const plans = [
        {
            name: 'Starter',
            price: '$0',
            desc: 'Perfect for individual creators',
            icon: Zap,
            features: ['5 AI Creatives / mo', 'Standard Ad Types', 'Email Support', 'Basic Reach Predictions'],
            cta: 'Get Started',
            active: false
        },
        {
            name: 'Professional',
            price: '$49',
            desc: 'For growing marketing teams',
            icon: Shield,
            features: ['Unlimited AI Creatives', 'All Ad Types (incl. TV)', 'AI Style Suggestions', 'Visual Performance Scoring', 'Brand Consistency Checker'],
            cta: 'Start Free Trial',
            active: true
        },
        {
            name: 'Enterprise',
            price: 'Custom',
            desc: 'Scale without limits',
            icon: Crown,
            features: ['Dedicated Account Manager', 'Custom API Access', 'SLA Guarantee', 'Advanced Role Management', 'Custom Style Training'],
            cta: 'Contact Sales',
            active: false
        }
    ];

    return (
        <div style={{ padding: '6rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem' }}>Simple, transparent pricing</h1>
                <p style={{ color: 'var(--secondary)', fontSize: '1.25rem' }}>Scale your creative production without breaking the bank.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
                {plans.map((plan) => (
                    <div
                        key={plan.name}
                        className="card"
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            padding: '3rem 2rem',
                            position: 'relative',
                            borderColor: plan.active ? 'var(--accent)' : 'var(--border)',
                            transform: plan.active ? 'scale(1.05)' : 'none',
                            zIndex: plan.active ? 10 : 1,
                            boxShadow: plan.active ? '0 20px 25px -5px rgb(0 0 0 / 0.1)' : 'none'
                        }}
                    >
                        {plan.active && (
                            <span style={{
                                position: 'absolute',
                                top: '-12px',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                background: 'var(--accent)',
                                color: 'white',
                                padding: '4px 12px',
                                borderRadius: '12px',
                                fontSize: '0.75rem',
                                fontWeight: 600
                            }}>
                                MOST POPULAR
                            </span>
                        )}
                        <div style={{ marginBottom: '2rem' }}>
                            <plan.icon size={32} color={plan.active ? 'var(--accent)' : 'var(--secondary)'} style={{ marginBottom: '1rem' }} />
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>{plan.name}</h3>
                            <p style={{ color: 'var(--secondary)', fontSize: '0.9rem' }}>{plan.desc}</p>
                        </div>
                        <div style={{ marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '3rem', fontWeight: 800 }}>{plan.price}</span>
                            {plan.price !== 'Custom' && <span style={{ color: 'var(--secondary)' }}>/mo</span>}
                        </div>
                        <ul style={{ listStyle: 'none', flex: 1, marginBottom: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {plan.features.map(f => (
                                <li key={f} style={{ display: 'flex', gap: '0.75rem', fontSize: '0.95rem', alignItems: 'flex-start' }}>
                                    <Check size={18} color="#10b981" style={{ marginTop: '2px', flexShrink: 0 }} />
                                    {f}
                                </li>
                            ))}
                        </ul>
                        <button className={clsx('button', plan.active ? 'button-primary' : 'button-outline')} style={{ width: '100%', padding: '1rem' }}>
                            {plan.cta}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PricingPage;
