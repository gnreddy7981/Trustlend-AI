import { Eye, EyeOff, LockKeyhole } from "lucide-react";

function PasswordField({
  id,
  name = id,
  label,
  value,
  onChange,
  visible,
  onToggle,
  autoComplete,
  minLength = 8,
  required = true,
}) {
  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>
      <div className="auth-input-wrap">
        <LockKeyhole className="auth-input-icon" size={17} aria-hidden="true" />
        <input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder="At least 8 characters"
          autoComplete={autoComplete}
          minLength={minLength}
          required={required}
        />
        <button
          className="password-toggle"
          type="button"
          onClick={onToggle}
          aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
          aria-pressed={visible}
        >
          {visible ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
    </div>
  );
}

export default PasswordField;
