
import React, { useEffect, useState } from "react";
import { FaSun, FaMoon } from "react-icons/fa"; // استيراد الأيقونات
import { IoSunnySharp } from "react-icons/io5";

const DarkMode = () => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  return (
    <div className="relative">
      {theme === "light" ? (
        <FaMoon
          onClick={toggleTheme}
          className="w-7 h-7 cursor-pointer text-green-400 transition-opacity duration-300"
        />
      ) : (
        <IoSunnySharp
          onClick={toggleTheme}
          className="w-7 h-7 cursor-pointer text-blue-500 transition-opacity duration-300"
        />
      )}
    </div>
  );
};

export default DarkMode;
