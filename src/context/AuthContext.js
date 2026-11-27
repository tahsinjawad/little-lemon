import { createContext, useContext, useEffect, useState } from 'react';
import * as authStorage from '../storage/authStorage';

const AuthContext = createContext(null);

export const DEFAULT_PROFILE = {
  phone: '',
  avatarUri: null,
  notifications: {
    orderStatus: true,
    specialOffers: true,
    newsletter: true,
  },
};

function withProfileDefaults(user) {
  if (!user) return null;
  return {
    ...DEFAULT_PROFILE,
    ...user,
    notifications: { ...DEFAULT_PROFILE.notifications, ...user.notifications },
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadSession() {
      try {
        const isLoggedIn = await authStorage.getLoggedIn();
        if (isLoggedIn) {
          const savedUser = await authStorage.getUser();
          setUser(withProfileDefaults(savedUser));
        }
      } finally {
        setIsLoading(false);
      }
    }
    loadSession();
  }, []);

  async function signUp({ firstName, lastName, email, password }) {
    const newUser = {
      ...DEFAULT_PROFILE,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim().toLowerCase(),
      password,
    };
    await authStorage.saveUser(newUser);
    await authStorage.setLoggedIn(true);
    setUser(newUser);
  }

  async function login({ email, password }) {
    const savedUser = await authStorage.getUser();

    const emailMatches = savedUser?.email === email.trim().toLowerCase();
    const passwordMatches = savedUser?.password === password;

    if (!emailMatches || !passwordMatches) {
      throw new Error('Incorrect email or password');
    }

    await authStorage.setLoggedIn(true);
    setUser(withProfileDefaults(savedUser));
  }

  async function updateProfile(changes) {
    const { email, password, ...allowedChanges } = changes; // email cannot be changed
    const updatedUser = { ...user, ...allowedChanges };
    await authStorage.saveUser(updatedUser);
    setUser(updatedUser);
    return updatedUser;
  }

  async function logout() {
    await authStorage.setLoggedIn(false);
    setUser(null);
  }

  const value = {
    user,
    isLoading,
    isLoggedIn: user !== null,
    signUp,
    login,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
