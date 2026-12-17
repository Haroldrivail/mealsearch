import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

const ToastContext = createContext(null);

export const TOAST_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  INFO: 'info',
  WARNING: 'warning',
};

let toastSeq = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timersRef = useRef(new Map());

  const clearTimer = useCallback((id) => {
    const entry = timersRef.current.get(id);
    if (entry?.timerId) {
      clearTimeout(entry.timerId);
    }
    timersRef.current.delete(id);
  }, []);

  const removeToast = useCallback(
    (id) => {
      clearTimer(id);
      setToasts((prev) => prev.filter((item) => item.id !== id));
    },
    [clearTimer]
  );

  const scheduleDismiss = useCallback(
    (id, remainingMs) => {
      if (!Number.isFinite(remainingMs) || remainingMs <= 0) return;
      const startedAt = Date.now();
      const timerId = setTimeout(() => {
        removeToast(id);
      }, remainingMs);
      timersRef.current.set(id, { timerId, remainingMs, startedAt });
    },
    [removeToast]
  );

  const pauseToast = useCallback((id) => {
    const entry = timersRef.current.get(id);
    if (!entry) return;
    clearTimeout(entry.timerId);
    const elapsed = Date.now() - entry.startedAt;
    const remaining = Math.max(0, entry.remainingMs - elapsed);
    timersRef.current.set(id, { timerId: null, remainingMs: remaining, startedAt: Date.now() });
  }, []);

  const resumeToast = useCallback(
    (id) => {
      const entry = timersRef.current.get(id);
      if (!entry || entry.timerId !== null) return;
      scheduleDismiss(id, Math.max(600, entry.remainingMs));
    },
    [scheduleDismiss]
  );

  const addToast = useCallback(
    (message, type = TOAST_TYPES.INFO, rawOptions = {}) => {
      const normalizedOptions =
        typeof rawOptions === 'number' ? { duration: rawOptions } : rawOptions || {};
      const { duration = 3400, action = null } = normalizedOptions;

      toastSeq += 1;
      const id =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `toast-${Date.now()}-${toastSeq}`;

      setToasts((prev) => [...prev.slice(-3), { id, message, type, duration, action }]);

      if (duration !== Infinity && Number.isFinite(duration) && duration > 0) {
        scheduleDismiss(id, duration);
      }

      return id;
    },
    [scheduleDismiss]
  );

  useEffect(() => {
    const activeTimers = timersRef.current;
    return () => {
      for (const entry of activeTimers.values()) {
        if (entry?.timerId) clearTimeout(entry.timerId);
      }
      activeTimers.clear();
    };
  }, []);

  const success = useCallback(
    (message, options) => addToast(message, TOAST_TYPES.SUCCESS, options),
    [addToast]
  );
  const error = useCallback(
    (message, options) => addToast(message, TOAST_TYPES.ERROR, options),
    [addToast]
  );
  const info = useCallback(
    (message, options) => addToast(message, TOAST_TYPES.INFO, options),
    [addToast]
  );
  const warning = useCallback(
    (message, options) => addToast(message, TOAST_TYPES.WARNING, options),
    [addToast]
  );

  const value = useMemo(
    () => ({
      toasts,
      addToast,
      removeToast,
      pauseToast,
      resumeToast,
      success,
      error,
      info,
      warning,
    }),
    [toasts, addToast, removeToast, pauseToast, resumeToast, success, error, info, warning]
  );

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToast() {
  return useContext(ToastContext);
}
