import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useToast } from './ToastContext';

const USER_STORAGE_KEY = 'mealsearch:user';
const AuthContext = createContext(null);

function readStoredUser() {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY) ?? localStorage.getItem('user');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && parsed.username) {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);
  const toast = useToast();

  const login = useCallback((username, password) => {
    const trimmedUser = username.trim();
    if (!trimmedUser || !password.trim()) {
      return false;
    }

    const normalizedId =
      trimmedUser
        .toLowerCase()
        .replace(/[^a-z0-9_-]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'chef';

    const nextUser = {
      id: normalizedId,
      username: trimmedUser,
      name: trimmedUser.charAt(0).toUpperCase() + trimmedUser.slice(1),
      isAuthenticated: true,
    };

    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
    } catch {
      // Ignore storage quota errors in restricted environments.
    }
    setUser(nextUser);
    return true;
  }, []);

  const logout = useCallback(() => {
    const departingName = user?.name;
    try {
      localStorage.removeItem(USER_STORAGE_KEY);
      localStorage.removeItem('user');
    } catch {
      // Ignore storage errors.
    }
    setUser(null);
    if (departingName) {
      toast?.info(`Signed out of ${departingName}'s profile.`, { duration: 2400 });
    }
  }, [user, toast]);

  const value = useMemo(
    () => ({
      user,
      isLoading: false,
      isAuthenticated: Boolean(user),
      login,
      logout,
    }),
    [user, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
