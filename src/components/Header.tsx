import React from "react";
import { useTheme } from "../context/ThemeContext";

export const Header: React.FC = () => {
  const { theme, setTheme } = useTheme();

  return (
    <header className="fixed w-full bg-white dark:bg-gray-900 text-black dark:text-white shadow z-10 flex justify-between items-center px-6 py-3">
      <div className="font-bold text-xl ">MyApp</div>
      <select
        className="rounded px-2 py-1 border"
        value={theme}
        onChange={(e) => setTheme(e.target.value as any)}
      >
        <option value="theme1">Minimalist</option>
        <option value="theme2">Dark/Sidebar</option>
        <option value="theme3">Colorful</option>
      </select>
    </header>
  );
};
