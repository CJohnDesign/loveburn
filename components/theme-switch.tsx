"use client";

import { useEffect, useState } from "react";

const OPTIONS = ["light", "dark", "system"] as const;
type Theme = (typeof OPTIONS)[number];

// Light, Dark, System. Saved in a cookie; the inline script in the root
// layout applies it before first paint.
export function ThemeSwitch() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const t = document.documentElement.dataset.theme as Theme | undefined;
    if (t && OPTIONS.includes(t)) setTheme(t);
  }, []);

  const pick = (t: Theme) => {
    setTheme(t);
    document.documentElement.dataset.theme = t;
    document.cookie = `lb_theme=${t}; path=/; max-age=31536000; samesite=lax`;
  };

  return (
    <fieldset className="theme-switch">
      <legend className="stamp">Theme</legend>
      {OPTIONS.map((t) => (
        <button key={t} type="button" aria-pressed={theme === t} onClick={() => pick(t)}>
          {t[0].toUpperCase() + t.slice(1)}
        </button>
      ))}
    </fieldset>
  );
}
