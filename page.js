// Shared by the blog and project pages: language and theme, same storage as the home page.
(() => {
  const root = document.documentElement;
  const langBtn = document.getElementById("lang");
  const themeBtn = document.getElementById("theme");
  const darkQuery = matchMedia("(prefers-color-scheme: dark)");

  const setLang = (lang) => {
    root.lang = lang;
    localStorage.setItem("lang", lang);
    if (langBtn) {
      langBtn.textContent = lang === "tr" ? "EN" : "TR";
      langBtn.setAttribute("aria-label", lang === "tr" ? "Switch to English" : "Türkçe'ye geç");
    }
    document.querySelectorAll("time[datetime]").forEach((t) => {
      const d = new Date(t.getAttribute("datetime") + "T12:00:00Z");
      if (!isNaN(d)) t.textContent = d.toLocaleDateString(lang === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
    });
    syncTheme();
  };
  const isDark = () => (root.dataset.theme ? root.dataset.theme === "dark" : darkQuery.matches);
  const syncTheme = () => {
    if (!themeBtn) return;
    const dark = isDark(), trLang = root.lang === "tr";
    themeBtn.setAttribute("aria-pressed", String(dark));
    themeBtn.setAttribute("aria-label", dark ? (trLang ? "Açık temaya geç" : "Switch to light mode") : (trLang ? "Koyu temaya geç" : "Switch to dark mode"));
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#16222e" : "#cfe3f3");
  };

  langBtn?.addEventListener("click", () => setLang(root.lang === "tr" ? "en" : "tr"));
  themeBtn?.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
    syncTheme();
  });
  darkQuery.addEventListener("change", syncTheme);

  const saved = localStorage.getItem("lang");
  setLang(saved || ((navigator.language || "").toLowerCase().startsWith("tr") ? "tr" : "en"));
})();
