import { AlertCircle, CheckCircle2, Info } from "lucide-react";

const noticeIcons = {
  error: AlertCircle,
  success: CheckCircle2,
  info: Info,
};

function AuthNotice({ notice }) {
  if (!notice) return null;

  const Icon = noticeIcons[notice.type] || Info;

  return (
    <div className={`auth-notice ${notice.type}`} role={notice.type === "error" ? "alert" : "status"}>
      <Icon size={17} aria-hidden="true" />
      <span>{notice.message}</span>
    </div>
  );
}

export default AuthNotice;
