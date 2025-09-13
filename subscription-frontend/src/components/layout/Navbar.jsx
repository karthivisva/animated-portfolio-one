import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { FaMoon, FaSun } from 'react-icons/fa';
import Button from '../ui/Button';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const { theme, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        <Link to={isAuthenticated ? '/dashboard' : '/'} className="text-base font-semibold">
          Subscriptio
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={toggle} aria-label="Toggle theme">
            {theme === 'dark' ? <FaSun /> : <FaMoon />}
          </Button>
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-600 dark:text-slate-300">{user?.name} ({user?.role})</span>
              <Button size="sm" variant="outline" onClick={logout}>Logout</Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/auth/login"><Button size="sm">Login</Button></Link>
              <Link to="/auth/register"><Button size="sm" variant="outline">Register</Button></Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

