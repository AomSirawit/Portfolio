"use client";

import { useEffect, useState } from "react";
import { MdDarkMode, MdLightMode } from "react-icons/md";

export default function ThemeToggle({ toLight, toDark }: { toLight: string; toDark: string }) {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? toLight : toDark}
      className="rounded-md p-2 text-muted transition-colors hover:text-ink"
    >
      {/* แสดงไอคอนตรงข้ามกับ theme ปัจจุบัน เพื่อสื่อว่าจะสลับไปทางไหน */}
      <span className="block h-[1.1rem] w-[1.1rem] text-[1.1rem]">
        {mounted && (theme === "dark" ? <MdLightMode /> : <MdDarkMode />)}
      </span>
    </button>
  );
}
