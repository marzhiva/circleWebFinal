import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { storage } from '@/lib/storage';
import type { Teacher } from '@/types/database';

export interface SignUpProfile {
  email: string;
  password: string;
  fullName: string;
  gender: string;
  phone: string;
  dateOfBirth: string;
  education: string[];
  experience: string[];
  certificates: string[];
}

interface AuthContextValue {
  user: { id: string; email: string } | null;
  teacher: Teacher | null;
  loading: boolean;
  signUp: (profile: SignUpProfile) => Promise<{ error: string | null }>;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => void;
  refreshTeacher: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<{ id: string; email: string } | null>(null);
  const [teacher, setTeacher] = useState<Teacher | null>(null);
  const [loading, setLoading] = useState(true);

  const loadTeacher = (uid: string) => {
    const t = storage.getTeacherById(uid);
    setTeacher(t);
  };

  const refreshTeacher = () => {
    if (user) loadTeacher(user.id);
  };

  useEffect(() => {
    const sessionId = storage.getSession();
    if (sessionId) {
      const t = storage.getTeacherById(sessionId);
      if (t) {
        setUser({ id: t.id, email: t.email });
        setTeacher(t);
      } else {
        storage.clearSession();
      }
    }
    setLoading(false);
  }, []);

  const signUp = async (profile: SignUpProfile) => {
    const { email, password, fullName, gender, phone, dateOfBirth, education, experience, certificates } = profile;

    if (storage.getTeacherByEmail(email)) {
      return { error: 'An account with this email already exists.' };
    }

    const t = storage.createTeacher({
      full_name: fullName,
      email,
      password,
      gender,
      phone_number: phone,
      date_of_birth: dateOfBirth || null,
      education,
      experience,
      certificates,
    });

    storage.setSession(t.id);
    setUser({ id: t.id, email: t.email });
    setTeacher(t);
    return { error: null };
  };

  const signIn = async (email: string, password: string) => {
    const t = storage.getTeacherByEmail(email);
    if (!t || t.password !== password) {
      return { error: 'Invalid email or password.' };
    }
    storage.setSession(t.id);
    setUser({ id: t.id, email: t.email });
    setTeacher(t);
    return { error: null };
  };

  const signOut = () => {
    storage.clearSession();
    setUser(null);
    setTeacher(null);
  };

  return (
    <AuthContext.Provider value={{ user, teacher, loading, signUp, signIn, signOut, refreshTeacher }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
