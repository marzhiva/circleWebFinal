import { Link, useNavigate } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { ChevronDown, LogOut, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function Header() {
  const { user, teacher, signOut } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSignOut = () => {
    setDropdownOpen(false);
    signOut();
    navigate('/');
  };

  return (
    <header className="bg-surface-container-lowest shadow-sm sticky top-0 z-50">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 w-full max-w-[1280px] mx-auto">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-headline-md font-bold text-primary font-brand">
            Circle
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className="text-label-md text-on-surface-variant hover:text-primary transition-colors duration-200 font-semibold border-b-2 border-primary pb-0.5"
            >
              Browse Activities
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen((v) => !v)}
                className="flex items-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary px-4 py-2 rounded-full transition-all duration-200"
              >
                <User size={16} />
                <span className="text-label-md font-semibold">
                  {teacher?.full_name || user.email}
                </span>
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-surface-container-lowest rounded-lg shadow-soft border border-outline-variant/30 py-2 z-[100] animate-scale-in">
                  <Link
                    to="/portal"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors"
                  >
                    <User size={15} />
                    <span className="text-label-md font-semibold">Profile</span>
                  </Link>
                  <hr className="my-1 border-outline-variant/20" />
                  <button
                    onClick={handleSignOut}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-error hover:bg-error/10 transition-colors"
                  >
                    <LogOut size={15} />
                    <span className="text-label-md font-semibold">Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-primary text-on-primary text-label-md font-semibold px-6 py-2.5 rounded-full hover:shadow-soft transition-all active:scale-95"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
