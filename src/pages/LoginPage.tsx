import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, BookOpen } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    setLoading(true);
    setError(null);
    const { error: err } = await signIn(email, password);
    setLoading(false);
    if (err) { setError(err); return; }
    navigate('/portal');
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-margin-mobile py-xl bg-gradient-to-b from-background to-surface-container-low">
      <div className="w-full max-w-[440px] animate-fade-up">
        {/* Card */}
        <div className="bg-surface-container-lowest rounded-lg shadow-soft overflow-hidden">
          <div className="p-lg">
            <div className="flex justify-center mb-6">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                <BookOpen size={28} className="text-primary" />
              </div>
            </div>
            <h1 className="text-headline-lg font-bold text-center mb-2">Welcome Back!</h1>
            <p className="text-body-md text-on-surface-variant text-center mb-8">
              Log in to manage your teaching schedule and classes.
            </p>

            {error && (
              <div className="mb-6 p-3 bg-error-container text-on-error-container rounded-lg text-label-md text-center">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-label-md font-semibold mb-2 text-on-surface-variant">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form__input w-full bg-white px-6 py-3"
                  placeholder="teacher@example.com"
                  autoComplete="email"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-label-md font-semibold text-on-surface-variant">Password</label>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="form__input w-full bg-white px-6 py-3 pr-14"
                    placeholder="••••••••"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-on-primary font-headline-md text-headline-md py-4 rounded-full shadow-soft hover:brightness-105 active:scale-[0.98] transition-all disabled:opacity-60 mt-2"
              >
                {loading ? 'Logging in…' : 'Login'}
              </button>
            </form>
          </div>

          {/* Sign up prompt */}
          <div className="bg-surface-container-low py-5 px-lg text-center border-t border-outline-variant/20 rounded-b-lg">
            <p className="text-body-md text-on-surface-variant">
              Don't have an account?{' '}
              <Link to="/register" className="text-primary font-bold hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
