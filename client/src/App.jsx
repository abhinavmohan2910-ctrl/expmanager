import { LogOut, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import Dashboard from "./pages/Dashboard.jsx";
import Login from "./pages/Login.jsx";
import { useAuth } from "./context/AuthContext.jsx";

export default function App() {
  const { user, isAuthenticated, loading, logout } = useAuth();
  const [theme, setTheme] = useState(() => localStorage.getItem("campus_theme") || "light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("campus_theme", theme);
  }, [theme]);

  if (loading) return <div className="screen-center">Loading your wallet...</div>;

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Campus Cash</p>
          <h1>{isAuthenticated ? `Hi, ${user.name}` : "Student Expense Tracker"}</h1>
        </div>
        <div className="top-actions">
          <button className="icon-button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} title="Toggle theme">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {isAuthenticated && (
            <button className="icon-button" onClick={logout} title="Log out">
              <LogOut size={18} />
            </button>
          )}
        </div>
      </header>
      {isAuthenticated ? <Dashboard /> : <Login />}
    </div>
  );
}
