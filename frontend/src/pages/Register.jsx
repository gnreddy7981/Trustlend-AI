import { useState } from "react";
import { ArrowRight, Mail, Phone, UserRound } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import AuthNotice from "../components/AuthNotice.jsx";
import PasswordField from "../components/PasswordField.jsx";
import { validateRegistration } from "../services/authService.js";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    role: "borrower",
    acceptedTerms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState(null);

  function updateField(event) {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setNotice(null);
    setLoading(true);
    try {
      if (!form.fullName.trim()) throw new Error("Enter your full name.");
      if (!/^[+]?[\d\s()-]{7,20}$/.test(form.mobile.trim())) {
        throw new Error("Enter a valid mobile number.");
      }
      validateRegistration(form);
      await new Promise((resolve) => window.setTimeout(resolve, 450));
      navigate("/login", {
        replace: true,
        state: { message: "Demo validation passed. No account was created; registration needs a backend connection." },
      });
    } catch (error) {
      setNotice({ type: "error", message: error.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      kicker="GET STARTED"
      title="Create your account"
      subtitle="Join a more transparent, intelligent lending experience."
      footer={<>Already have an account? <Link to="/login">Sign in <ArrowRight size={15} /></Link></>}
    >
      <form className="auth-form register-form" onSubmit={handleSubmit}>
        <AuthNotice notice={notice} />

        <div className="auth-field">
          <label htmlFor="register-name">Full name</label>
          <div className="auth-input-wrap">
            <UserRound className="auth-input-icon" size={17} aria-hidden="true" />
            <input id="register-name" name="fullName" value={form.fullName} onChange={updateField} placeholder="Your full name" autoComplete="name" required />
          </div>
        </div>

        <div className="auth-field">
          <label htmlFor="register-email">Email address</label>
          <div className="auth-input-wrap">
            <Mail className="auth-input-icon" size={17} aria-hidden="true" />
            <input id="register-email" name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" autoComplete="email" required />
          </div>
        </div>

        <div className="auth-field">
          <label htmlFor="register-mobile">Mobile number</label>
          <div className="auth-input-wrap">
            <Phone className="auth-input-icon" size={17} aria-hidden="true" />
            <input id="register-mobile" name="mobile" type="tel" value={form.mobile} onChange={updateField} placeholder="+91 98765 43210" autoComplete="tel" required />
          </div>
        </div>

        <div className="auth-field">
          <label htmlFor="register-role">I want to join as</label>
          <select id="register-role" name="role" value={form.role} onChange={updateField}>
            <option value="borrower">Borrower</option>
            <option value="lender">Lender</option>
          </select>
        </div>

        <PasswordField
          id="register-password"
          name="password"
          label="Password"
          value={form.password}
          onChange={updateField}
          visible={showPassword}
          onToggle={() => setShowPassword((current) => !current)}
          autoComplete="new-password"
        />

        <PasswordField
          id="register-confirmPassword"
          name="confirmPassword"
          label="Confirm password"
          value={form.confirmPassword}
          onChange={updateField}
          visible={showConfirmPassword}
          onToggle={() => setShowConfirmPassword((current) => !current)}
          autoComplete="new-password"
        />

        <label className="auth-check auth-terms">
          <input type="checkbox" name="acceptedTerms" checked={form.acceptedTerms} onChange={updateField} />
          <span className="checkmark" />
          <span>I agree to the Terms and Conditions</span>
        </label>

        <button className="auth-submit" type="submit" disabled={loading}>
          {loading ? <><span className="auth-spinner" />Creating account…</> : <>Create account <ArrowRight size={17} /></>}
        </button>
      </form>
    </AuthLayout>
  );
}

export default Register;
