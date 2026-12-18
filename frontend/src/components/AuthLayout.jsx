import { ArrowUpRight, Blocks, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

function AuthLayout({ title, subtitle, kicker, children, footer }) {
  return (
    <main className="auth-page">
      <div className="auth-frame">
        <section className="auth-promo" aria-label="Trustlend AI platform">
          <Link className="auth-brand" to="/login" aria-label="Trustlend AI home">
            <span className="auth-brand-icon"><ShieldCheck size={23} /></span>
            <span className="auth-brand-copy">
              <strong>Trustlend<span> AI</span></strong>
              <small>SMART LENDING PLATFORM</small>
            </span>
          </Link>

          <div className="auth-promo-content">
            <span className="auth-overline"><span /> TRUSTLEND AI</span>
            <h1>Build trust.<br />Move finance <span>forward.</span></h1>
            <p>
              A smarter lending experience, bringing AI insights and transparent
              blockchain records together.
            </p>

            <div className="auth-promo-cards">
              <div className="auth-promo-card">
                <span className="promo-card-icon"><Sparkles size={17} /></span>
                <div><strong>Intelligence, built in</strong><small>AI-ready lending insights</small></div>
                <ArrowUpRight size={16} />
              </div>
              <div className="auth-promo-card">
                <span className="promo-card-icon"><Blocks size={17} /></span>
                <div><strong>Trust you can verify</strong><small>Transparent blockchain records</small></div>
                <ArrowUpRight size={16} />
              </div>
            </div>
          </div>

          <div className="auth-promo-footer">
            <span className="auth-pulse" /> DEMO ENVIRONMENT
            <span>© 2026 Trustlend AI</span>
          </div>
          <div className="auth-orb auth-orb-one" />
          <div className="auth-orb auth-orb-two" />
        </section>

        <section className="auth-panel">
          <div className="auth-panel-inner">
            <div className="auth-mobile-brand">
              <span className="auth-brand-icon"><ShieldCheck size={21} /></span>
              <span className="auth-brand-copy">
                <strong>Trustlend<span> AI</span></strong>
                <small>SMART LENDING PLATFORM</small>
              </span>
            </div>
            <div className="auth-heading">
              <span className="auth-kicker">{kicker}</span>
              <h2>{title}</h2>
              <p>{subtitle}</p>
            </div>
            {children}
            {footer && <div className="auth-form-footer">{footer}</div>}
            <p className="auth-demo-note">
              Demo experience only. No real account or identity is verified.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default AuthLayout;
