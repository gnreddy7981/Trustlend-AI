import { useState } from "react";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import AuthNotice from "../components/AuthNotice.jsx";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setNotice(null);
    setLoading(true);
    await new Promise((resolve) => window.setTimeout(resolve, 400));
    setNotice({
      type: "info",
      message: "Password recovery is not connected yet. No reset email has been sent.",
    });
    setLoading(false);
  }

  return (
    <AuthLayout
      kicker="ACCOUNT RECOVERY"
      title="Forgot password?"
      subtitle="Enter your email address and we’ll show you the next steps available in this demo."
      footer={<Link className="auth-back-link" to="/login"><ArrowLeft size={15} /> Back to sign in</Link>}
    >
      <form className="auth-form recovery-form" onSubmit={handleSubmit}>
        <AuthNotice notice={notice} />
        <div className="auth-field">
          <label htmlFor="recovery-email">Email address</label>
          <div className="auth-input-wrap">
            <Mail className="auth-input-icon" size={17} aria-hidden="true" />
            <input
              id="recovery-email"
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
        <button className="auth-submit" type="submit" disabled={loading}>
          {loading ? <><span className="auth-spinner" />Checking…</> : <>Send reset link <ArrowRight size={17} /></>}
        </button>
      </form>
    </AuthLayout>
  );
}

export default ForgotPassword;
