import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeButton() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const syncTheme = () => setDark(document.documentElement.classList.contains("dark"));
    syncTheme();
    window.addEventListener("novacore-theme-change", syncTheme);
    return () => window.removeEventListener("novacore-theme-change", syncTheme);
  }, []);

  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.setAttribute("content", next ? "#071423" : "#ffffff");
    });
    try {
      localStorage.setItem("novacore-theme", next ? "dark" : "light");
    } catch (error) {
      console.warn("Theme preference could not be saved.", error);
    }
    window.dispatchEvent(new Event("novacore-theme-change"));
    setDark(next);
  }

  return <button className="icon-button" type="button" onClick={toggle} aria-label={`Switch to ${dark ? "light" : "dark"} theme`}>{dark ? <Sun size={16} /> : <Moon size={16} />}</button>;
}
