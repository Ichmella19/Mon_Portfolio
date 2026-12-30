import { useEffect, useState } from "react";
import { IoMoon, IoSunny } from "react-icons/io5";

// La classe "dark" est posée sur <html> par le script de index.html avant
// l'affichage de la page, pour éviter un flash de la mauvaise couleur.
const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Stockage bloqué par le navigateur : le choix n'est juste pas mémorisé.
    }
  }, [isDark]);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Mode sombre"
      title={isDark ? "Passer en mode clair" : "Passer en mode sombre"}
      onClick={() => setIsDark((prev) => !prev)}
      className="relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border border-black bg-white transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-white dark:bg-black"
    >
      <span className="inline-flex h-6 w-6 translate-x-1 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 dark:translate-x-7 dark:bg-white dark:text-black">
        {isDark ? <IoMoon /> : <IoSunny />}
      </span>
    </button>
  );
};

export default ThemeToggle;
