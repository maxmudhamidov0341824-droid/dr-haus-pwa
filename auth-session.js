const SESSION_KEY = "drhaus_role_session_v1";

/**
 * Foydalanuvchining roli va sahifasini localStorage'da saqlaydi.
 * @param {"direktor"|"operator"|"nurse"|"patient"} role
 * @param {string} page - Masalan: "./hamshira.html"
 */
export function saveRoleSession(role, page = "") {
  try {
    if (!role) return;
    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify({
        role: String(role),
        page: String(page || ""),
        updatedAt: Date.now()
      })
    );
  } catch (_) {}
}

/**
 * Saqlangan rol sessiyasini qaytaradi.
 * Agar topilmasa yoki xato bo'lsa, bo'sh obyekt qaytaradi.
 */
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

/**
 * Chiqish (logout) paytida saqlangan rol sessiyasini tozalaydi.
 */
export function clearRoleSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch (_) {}
}
