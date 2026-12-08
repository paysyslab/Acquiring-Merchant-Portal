import React from 'react';
import logo from './assets/bahl-logo.png';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Laptop, CreditCard, BarChart3, FileText, Users, Menu, TrendingUp } from 'lucide-react';

type Props = {
  email: string;
  password: string;
  passwordVisible: boolean;
  demo: { email: string; password: string; otp: string };
  onEmail: (v: string) => void;
  onPassword: (v: string) => void;
  onTogglePassword: () => void;
  onFillDemo: () => void;
  onForgot: () => void;
  onSubmit: () => void;
};

export function LoginView(p: Props) {
  return (
    <div className="bl">
      <div className="bl-card">
        <section className="bl-hero" aria-hidden="true">
          <Swooshes />
          <div className="bl-hero-logo"><BankLogo /></div>
          <h1>Empowering Merchants,<br />Simplifying Payments</h1>
          <PhoneMock />
        </section>

        <form className="bl-form" onSubmit={e => { e.preventDefault(); p.onSubmit(); }}>
          <div className="bl-brand">
            <BankLogo className="bl-brand-logo" />
            <span className="bl-brand-rule" />
            <div>
              <b>Bank AL Habib</b>
              <small>Merchant Portal</small>
            </div>
          </div>

          <h2>Welcome Back</h2>
          <p className="bl-sub">Sales preview — use the supplied test account only.</p>

          <label className="bl-label" htmlFor="bl-email">Email <span>*</span></label>
          <div className="bl-field">
            <Mail size={18} />
            <input id="bl-email" type="email" required placeholder="Enter your email address" value={p.email} onChange={e => p.onEmail(e.target.value)} />
          </div>

          <label className="bl-label" htmlFor="bl-pass">Password <span>*</span></label>
          <div className="bl-field">
            <Lock size={18} />
            <input id="bl-pass" type={p.passwordVisible ? 'text' : 'password'} required placeholder="Enter your password" value={p.password} onChange={e => p.onPassword(e.target.value)} />
            <button type="button" className="bl-eye" aria-label={p.passwordVisible ? 'Hide password' : 'Show password'} onClick={p.onTogglePassword}>
              {p.passwordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div className="bl-forgot">
            <button type="button" onClick={p.onForgot}>Forgot Password?</button>
          </div>

          <button type="submit" className="bl-submit">Login <ArrowRight size={18} /></button>

          <div className="bl-demo">
            <div className="bl-demo-body">
              <Laptop size={22} className="bl-demo-icon" />
              <div className="bl-demo-text">
                <div className="bl-demo-head">
                  <b>Sales Preview · Test Account</b>
                  <button type="button" onClick={p.onFillDemo}>Fill in</button>
                </div>
                <dl>
                  <dt>Email:</dt><dd>{p.demo.email}</dd>
                  <dt>Password:</dt><dd>{p.demo.password}</dd>
                  <dt>Authenticator code:</dt><dd>{p.demo.otp}</dd>
                </dl>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export function BankLogo({ className }: { className?: string }) {
  return <img src={logo} alt="Bank AL Habib" className={className} draggable={false} />;
}

export const bankLogoSrc = logo;

export function Emblem({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 44" fill="none" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round">
      <path d="M4 15 20 4l16 11v25H4z" stroke="currentColor" />
      <path d="M4 25 20 15l16 10" stroke="var(--bl-gold)" />
      <path d="M4 35 20 25l16 10" stroke="var(--bl-gold)" />
    </svg>
  );
}

function Swooshes() {
  return (
    <svg className="bl-swoosh" viewBox="0 0 500 600" preserveAspectRatio="none" fill="none">
      <path d="M-40 520C120 440 260 300 540 240" stroke="#ffffff10" strokeWidth="90" />
      <path d="M-20 600C160 520 330 420 540 400" stroke="#00000018" strokeWidth="120" />
      <path d="M-40 470C140 400 300 280 540 210" stroke="var(--bl-gold)" strokeWidth="2.5" opacity=".75" />
      <path d="M260 600C340 520 430 480 540 470" stroke="var(--bl-gold)" strokeWidth="2" opacity=".55" />
    </svg>
  );
}

function PhoneMock() {
  const tiles = [
    { icon: <CreditCard size={16} />, label: 'Take Payment' },
    { icon: <BarChart3 size={16} />, label: 'Transactions' },
    { icon: <FileText size={16} />, label: 'Settlements' },
    { icon: <Users size={16} />, label: 'My Account' },
  ];
  const bars = [14, 22, 30, 42, 56, 74];
  return (
    <div className="bl-phone">
      <div className="bl-phone-screen">
        <div className="bl-phone-status"><span>9:41</span><span className="bl-notch" /><span>●●●</span></div>
        <div className="bl-phone-top">
          <div className="bl-phone-bar"><Emblem className="bl-phone-emblem" /> Merchant Portal <Menu size={14} className="bl-phone-menu" /></div>
          <div className="bl-phone-hello">Welcome Back,<b>Merchant</b></div>
        </div>
        <div className="bl-phone-tiles">
          {tiles.map(t => <div key={t.label} className="bl-tile">{t.icon}<span>{t.label}</span></div>)}
        </div>
        <div className="bl-sales">
          <div className="bl-sales-head"><span>Today's Sales</span><em><TrendingUp size={9} /> +12.4%</em></div>
          <strong>PKR 248,750</strong>
          <div className="bl-bars">{bars.map((h, i) => <i key={i} style={{ height: h + '%', opacity: 0.35 + i * 0.13 }} />)}</div>
        </div>
      </div>
    </div>
  );
}
