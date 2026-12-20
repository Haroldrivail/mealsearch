import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { TOAST_TYPES } from '../contexts/ToastContext';

const VARIANT_MAP = {
  [TOAST_TYPES.SUCCESS]: {
    Icon: CheckCircle2,
    accentClass: 'border-l-[var(--herb)] text-[var(--herb)]',
  },
  [TOAST_TYPES.ERROR]: {
    Icon: AlertCircle,
    accentClass: 'border-l-[var(--danger)] text-[var(--danger)]',
  },
  [TOAST_TYPES.WARNING]: {
    Icon: AlertTriangle,
    accentClass: 'border-l-[var(--signal)] text-[var(--signal)]',
  },
  [TOAST_TYPES.INFO]: {
    Icon: Info,
    accentClass: 'border-l-[var(--accent)] text-[var(--accent-text)]',
  },
};

export default function Toast({ toast, onRemove, onPause, onResume }) {
  const { Icon, accentClass } = VARIANT_MAP[toast.type] || VARIANT_MAP[TOAST_TYPES.INFO];

  const handleAction = () => {
    toast.action?.onClick?.();
    onRemove(toast.id);
  };

  return (
    <div
      role="status"
      onMouseEnter={() => onPause?.(toast.id)}
      onMouseLeave={() => onResume?.(toast.id)}
      onFocus={() => onPause?.(toast.id)}
      onBlur={() => onResume?.(toast.id)}
      className={`pointer-events-auto flex items-start gap-3 w-full sm:w-auto sm:min-w-[18rem] max-w-sm rounded-[2px] border border-[var(--border)] border-l-4 ${accentClass} bg-[var(--surface)] px-3.5 py-3 shadow-[var(--shadow-elevated)] animate-toast-in`}
    >
      <Icon className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-[var(--ink)] [overflow-wrap:anywhere]">
          {toast.message}
        </p>
        {toast.action && (
          <button
            type="button"
            onClick={handleAction}
            className="mt-1.5 inline-flex items-center px-2.5 py-1 rounded-[2px] text-xs font-semibold bg-[var(--accent-soft)] text-[var(--accent-text)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors cursor-pointer"
          >
            {toast.action.text}
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={() => onRemove(toast.id)}
        aria-label="Dismiss notification"
        className="inline-flex items-center justify-center w-7 h-7 rounded-[2px] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors shrink-0 cursor-pointer"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
