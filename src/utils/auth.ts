const ADMIN_USER_KEY = "tax_portal_admin_user_v1";

// store only a SHA-256 of password
async function hashPassword(password: string) {
  const enc = new TextEncoder();
  const data = enc.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

// create default admin (password: admin123) if none exists
export async function ensureDefaultAdmin() {
  if (!localStorage.getItem(ADMIN_USER_KEY)) {
    const hash = await hashPassword("admin123");
    localStorage.setItem(ADMIN_USER_KEY, JSON.stringify({ username: "admin", passwordHash: hash }));
  }
}

export async function login(username: string, password: string) {
  const raw = localStorage.getItem(ADMIN_USER_KEY);
  if (!raw) return false;
  const { username: u, passwordHash } = JSON.parse(raw);
  if (u !== username) return false;
  const hash = await hashPassword(password);
  if (hash === passwordHash) {
    sessionStorage.setItem("tax_portal_logged_in", "1");
    return true;
  }
  return false;
}

export function logout() {
  sessionStorage.removeItem("tax_portal_logged_in");
}

export function isLoggedIn() {
  return sessionStorage.getItem("tax_portal_logged_in") === "1";
}