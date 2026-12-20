import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [validationError, setValidationError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();

  const from = location.state?.from?.pathname || '/favorites';
  const contextMessage = location.state?.message;

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!username.trim() || !password.trim()) {
      setValidationError('Chef name and passcode are required.');
      return;
    }

    const ok = login(username, password);
    if (ok) {
      setValidationError('');
      toast?.success(`Signed in as ${username.trim()}`, { duration: 2400 });
      navigate(from, { replace: true });
    } else {
      setValidationError('Unable to initialize local profile with those values.');
    }
  };

  return (
    <div className="max-w-md mx-auto px-5 py-12 sm:py-16">
      <section className="border-t-2 border-[var(--accent)] bg-[var(--surface)] p-6 sm:p-8 border-x border-b border-x-[var(--border)] border-b-[var(--border)] enter-surface">
        <div className="flex items-center gap-3 mb-5">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--accent-soft)] text-[var(--accent-text)]">
            <User className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display italic text-sm text-[var(--herb)]">
              Local profile
            </p>
            <h1 className="font-display text-2xl font-semibold text-[var(--ink)]">
              Chef Sign In
            </h1>
          </div>
        </div>

        <p className="text-sm text-[var(--ink-muted)] mb-6">
          Open a named browser cookbook profile so saved recipes stay separate per chef.
        </p>

        {contextMessage && (
          <div className="mb-4 border-l-2 border-[var(--accent)] bg-[var(--accent-soft)] px-3.5 py-2.5 text-sm text-[var(--ink)]">
            {contextMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="chef-username"
              className="block text-sm font-semibold text-[var(--ink)] mb-1.5"
            >
              Chef name
            </label>
            <input
              id="chef-username"
              name="username"
              type="text"
              autoComplete="username"
              enterKeyHint="next"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (validationError) setValidationError('');
              }}
              placeholder="e.g., Harold"
              className="w-full min-h-[2.75rem] px-3.5 py-2 rounded-[2px] border border-[var(--border-control)] bg-[var(--bg)] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
            />
          </div>

          <div>
            <label
              htmlFor="chef-passcode"
              className="block text-sm font-semibold text-[var(--ink)] mb-1.5"
            >
              Local passcode
            </label>
            <input
              id="chef-passcode"
              name="password"
              type="password"
              autoComplete="current-password"
              enterKeyHint="done"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (validationError) setValidationError('');
              }}
              placeholder="Any non-empty passcode"
              className="w-full min-h-[2.75rem] px-3.5 py-2 rounded-[2px] border border-[var(--border-control)] bg-[var(--bg)] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
            />
          </div>

          {/* Reserved fixed-height error container ensures 0px layout shift on validation errors */}
          <div className="min-h-[2.75rem] flex items-start" aria-live="polite">
            {validationError && (
              <p
                role="alert"
                className="flex items-start gap-1.5 text-xs sm:text-sm font-medium text-[var(--danger)]"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{validationError}</span>
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full min-h-[2.75rem] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[2px] bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors cursor-pointer active:scale-[0.98]"
          >
            <span>Open Chef Profile</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--ink-muted)]">
          <span>Browser storage only</span>
          <Link
            to="/"
            className="font-semibold text-[var(--accent-text)] hover:underline underline-offset-4"
          >
            Return to recipes
          </Link>
        </div>
      </section>
    </div>
  );
}
