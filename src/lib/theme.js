// Fixed brand accent (neon lime). Kept as a CSS variable so Tailwind's `sun` colour reads it.
export const ACCENT = "215 224 33";
export function applyTheme() {
  document.documentElement.style.setProperty("--sun", ACCENT);
}
