const SESSION_KEY = "drhaus_role_session_v1";

export const ROLE_PAGES = {
  direktor: "./index.html",
  operator: "./operator.html",
  nurse: "./hamshira.html",
  patient: "./bemor.html"
};

export function saveRoleSession(role, page = "") {
  try {
    if (!role) return;
    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify({
        role: String(role),
        page: String(page || ROLE_PAGES[role] || ""),
        updatedAt: Date.now()
      })
    );
  } catch (_) {}
}

export function getSavedRoleSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return { role: "", page: "", updatedAt: 0 };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return { role: "", page: "", updatedAt: 0 };
    }
    return {
      role: typeof parsed.role === "string" ? parsed.role : "",
      page: typeof parsed.page === "string" ? parsed.page : "",
      updatedAt: Number(parsed.updatedAt || 0)
    };
  } catch (_) {
    return { role: "", page: "", updatedAt: 0 };
  }
}

export function clearRoleSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch (_) {}
}

export function redirectByRole(role, currentFile = "") {
  const target = ROLE_PAGES[role];
  if (!target) return;
  const targetFile = target.replace("./", "");
  if (currentFile && currentFile.replace("./", "") === targetFile) return;
  window.location.replace(target);
}
