import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "../lib/utils";


export const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  //  Run this code only one time, when the page first loads.
  useEffect(() => {
    // Check if the user has already chosen dark mode or light mode earlier.
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark") {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    }
  }, []);

  const toggleTheme = () => {
    //  Currently in dark mode — switch to light
    if (isDarkMode) {
      document.documentElement.classList.remove("dark"); // Remove dark class from <html>
      localStorage.setItem("theme", "light"); // Save preference as "light" in localStorage
      setIsDarkMode(false); // Update state to false (light mode)
    } else {
      document.documentElement.classList.add("dark"); // Add dark class to <html>
      localStorage.setItem("theme", "dark"); // Save preference as "dark" in localStorage
      setIsDarkMode(true); //Update state to true (dark mode)
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "fixed max-sm:hidden top-5 right-5 z-50 p-2 rounded-full transition-colors duration-300",
        "focus:outline-none"
      )}
    >
      {isDarkMode ? (
        <Sun className="h-6 w-6 text-black-500" />
      ) : (
        <Moon className="h-6 w-6 text-white-500" />
      )}
    </button>
  );
};
