import { useState } from "react";
import { ArrowRight, Mail, Wallet } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import AuthNotice from "../components/AuthNotice.jsx";
import PasswordField from "../components/PasswordField.jsx";
import { signInDemo } from "../services/authService.js";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState(
    location.state?.message
      ? { type: "success", message: location.state.message }
      : null,
  );

  async function handleSubmit(event) {
    event.preventDefault();
    setNotice(null);
    setLoading(true);
    try {
      await signInDemo({ email: email.trim(), password, rememberMe });
      navigate(location.state?.from?.pathname || "/dashboard", { replace: true });
    } catch (error) {
      setNotice({ type: "error", message: error.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      kicker="SECURE ACCESS"
      title="Welcome back"
      subtitle="Sign in to continue to your Trustlend AI workspace."
      footer={<>New to Trustlend AI? <Link to="/register">Create an account <ArrowRight size={15} /></Link></>}
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <AuthNotice notice={notice} />
        <div className="auth-field">
          <label htmlFor="login-email">Email address</label>
          <div className="auth-input-wrap">
            <Mail className="auth-input-icon" size={17} aria-hidden="true" />
            <input
              id="login-email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </div>
        </div>

        <PasswordField
          id="login-password"
          label="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          visible={showPassword}
          onToggle={() => setShowPassword((current) => !current)}
          autoComplete="current-password"
        />

        <div className="auth-options">
          <label className="auth-check">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            <span className="checkmark" />
            Remember me
          </label>
          <Link to="/forgot-password">Forgot password?</Link>
        </div>

        <button className="auth-submit" type="submit" disabled={loading}>
          {loading ? <><span className="auth-spinner" />Signing in…</> : <>Sign in <ArrowRight size={17} /></>}
        </button>

        <div className="auth-divider"><span>OR</span></div>

        <button
          className="auth-wallet-button"
          type="button"
          onClick={() => setNotice({ type: "info", message: "Wallet connection is a UI preview and is not connected yet." })}
        >
          <Wallet size={17} /> Connect wallet
          <span className="wallet-preview-tag">PREVIEW</span>
        </button>
        <p className="auth-form-caption">Use any valid email and an 8+ character password to enter the demo.</p>
      </form>
    </AuthLayout>
  );
}

export default Login;
