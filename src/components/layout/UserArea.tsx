import { useState } from "react";
import { Button } from "../ui/button";
import { Moon, Sun } from "lucide-react";

const UserArea = () => {
  const [isDark, setIsDark] = useState(true); // Dark theme as default

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (isDark) {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
    }
  };

  return (
    <div className="flex items-center gap-2">
      {/* Theme Toggle Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleTheme}
        className="h-9 w-9"
        aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      >
        {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </Button>

      <Button variant="outline" size="sm" aria-label="User profile menu">
        Profile
      </Button>
    </div>
  );
};

export default UserArea;
