import { createContext, useContext, useState } from 'react';

const STORAGE_KEY = 'resunova-auth-user';

const AuthContext = createContext({
  user: null,
  isAuthenticated: false,
  login: () => {},
  signup: () => {},
  logout: () => {},
});

function getInitialUser() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.email) return parsed;
  } catch {
    // Ignore invalid storage data
  }
  return null;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getInitialUser);

  const persistUser = (nextUser) => {
    setUser(nextUser);
    try {
      if (nextUser) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage access errors
    }
  };

  const login = ({ email }) => {
    const cleanEmail = email.trim();
    const derivedName = cleanEmail.split('@')[0] || 'User';
    persistUser({ name: derivedName, email: cleanEmail });
  };

  const signup = ({ name, email }) => {
    persistUser({ name: name.trim(), email: email.trim() });
  };

  const logout = () => {
    persistUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
