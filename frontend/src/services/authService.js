const DEMO_SESSION_KEY = "trustlend-ai-demo-session";

function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function hasDemoSession() {
  return sessionStorage.getItem(DEMO_SESSION_KEY) === "active"
    || localStorage.getItem(DEMO_SESSION_KEY) === "active";
}

export async function signInDemo({ email, password, rememberMe }) {
  if (!validEmail(email) || password.length < 8) {
    throw new Error("Enter a valid email address and a password with at least 8 characters.");
  }

  await new Promise((resolve) => window.setTimeout(resolve, 650));
  if (rememberMe) {
    localStorage.setItem(DEMO_SESSION_KEY, "active");
    sessionStorage.removeItem(DEMO_SESSION_KEY);
  } else {
    sessionStorage.setItem(DEMO_SESSION_KEY, "active");
    localStorage.removeItem(DEMO_SESSION_KEY);
  }
  return { mode: "demo" };
}

export function validateRegistration({ email, password, confirmPassword, role, acceptedTerms }) {
  if (!validEmail(email)) throw new Error("Enter a valid email address.");
  if (password.length < 8) throw new Error("Use a password with at least 8 characters.");
  if (password !== confirmPassword) throw new Error("Your passwords do not match.");
  if (role !== "borrower" && role !== "lender") throw new Error("Choose Borrower or Lender.");
  if (!acceptedTerms) throw new Error("Accept the terms to continue.");
}
