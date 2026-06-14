import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { useSubscription } from "@/hooks/useSubscription";
import {
  type StudyData,
  emptyStudy,
  loadStudy,
  loadGuestStudy,
  saveStudy,
  saveGuestStudy,
  clearGuestStudy,
  mergeStudy,
  applyAnswer,
  applyChapterRead,
} from "@/lib/study-data";
import { isAdminEmail } from "@/lib/admin";

export interface User {
  id: string;
  email: string;
  name: string;
  readChapters: string[];
  chapterProgress: Record<string, { answered: number; correct: number }>;
  questionResults: Record<string, boolean>;
  wrongAnswerIds: string[];
}

interface AuthCtx {
  user: User | null;
  study: StudyData;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  loginWithGoogle: () => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ ok: boolean; error?: string }>;
  recordAnswer: (chapterSlug: string, questionId: string, correct: boolean) => void;
  markChapterRead: (chapterSlug: string) => void;
  isSubscribed: boolean;
  isAdmin: boolean;
  subscription: ReturnType<typeof useSubscription>["subscription"];
}

const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authUser, setAuthUser] = useState<{ id: string; email: string; name: string } | null>(null);
  const [study, setStudy] = useState<StudyData>(emptyStudy);
  const [loading, setLoading] = useState(true);
  const { isActive, subscription } = useSubscription(authUser?.id);

  useEffect(() => {
    let mounted = true;

    const hydrate = async (session: { user?: { id: string; email?: string; user_metadata?: Record<string, string> } } | null) => {
      if (!session?.user) {
        if (mounted) {
          setAuthUser(null);
          setStudy(loadGuestStudy());
          setLoading(false);
        }
        return;
      }

      const u = session.user;
      const meta = u.user_metadata || {};
      const name = meta.name || meta.full_name || (u.email?.split("@")[0] ?? "");
      const guest = loadGuestStudy();
      const saved = loadStudy(u.id);
      const merged = Object.keys(guest.questionResults).length || guest.readChapters.length
        ? mergeStudy(saved, guest)
        : saved;

      if (Object.keys(guest.questionResults).length || guest.readChapters.length) {
        saveStudy(u.id, merged);
        clearGuestStudy();
      }

      if (mounted) {
        setAuthUser({ id: u.id, email: u.email ?? "", name });
        setStudy(merged);
        setLoading(false);
      }
    };

    supabase.auth.getSession().then(({ data }) => hydrate(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      hydrate(session);
    });
    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const persistStudy = (next: StudyData) => {
    setStudy(next);
    if (authUser) saveStudy(authUser.id, next);
    else saveGuestStudy(next);
  };

  const login: AuthCtx["login"] = async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  };

  const loginWithGoogle = async () => {
    await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
  };

  const register: AuthCtx["register"] = async (name, email, password) => {
    if (password.length < 6) return { ok: false, error: "Şifre en az 6 karakter olmalı." };
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name }, emailRedirectTo: `${window.location.origin}/panel` },
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  };

  const logout = async () => {
    await supabase.auth.signOut();
  };

  const resetPassword: AuthCtx["resetPassword"] = async (email) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/sifre-sifirla`,
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  };

  const recordAnswer: AuthCtx["recordAnswer"] = (chapterSlug, questionId, correct) => {
    persistStudy(applyAnswer(study, chapterSlug, questionId, correct));
  };

  const markChapterRead: AuthCtx["markChapterRead"] = (slug) => {
    persistStudy(applyChapterRead(study, slug));
  };

  const user: User | null = authUser ? { ...authUser, ...study } : null;
  const isAdmin = !!authUser && isAdminEmail(authUser.email);

  return (
    <Ctx.Provider
      value={{
        user,
        study,
        loading,
        login,
        loginWithGoogle,
        register,
        logout,
        resetPassword,
        recordAnswer,
        markChapterRead,
        isSubscribed: isActive || isAdmin,
        isAdmin,
        subscription,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
