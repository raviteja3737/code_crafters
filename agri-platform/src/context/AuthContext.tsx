import React, { createContext, useEffect, useState } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase, isDemoMode } from '../services/api';

// Demo user object used when Supabase is not connected
const DEMO_USER = {
    id: 'demo-user-001',
    email: 'demo@agri-ai.com',
    user_metadata: { full_name: 'Demo Farmer' },
    app_metadata: {},
    aud: 'authenticated',
    created_at: new Date().toISOString(),
} as unknown as User;

interface AuthContextType {
    session: Session | null;
    user: User | null;
    loading: boolean;
    signOut: () => Promise<void>;
    isDemoMode: boolean;
}

export const AuthContext = createContext<AuthContextType>({
    session: null,
    user: null,
    loading: true,
    signOut: async () => { },
    isDemoMode: false,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [session, setSession] = useState<Session | null>(null);
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // ---------- DEMO MODE: skip Supabase auth entirely ----------
        if (isDemoMode) {
            setUser(DEMO_USER);
            setSession(null);
            setLoading(false);
            return;
        }

        // ---------- REAL MODE ----------
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setUser(session?.user ?? null);
            setLoading(false);
        });

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
            setUser(session?.user ?? null);
            setLoading(false);
        });

        return () => subscription.unsubscribe();
    }, []);

    const signOut = async () => {
        if (isDemoMode) {
            // In demo mode sign-out is a no-op
            return;
        }
        await supabase.auth.signOut();
    };

    return (
        <AuthContext.Provider value={{ session, user, loading, signOut, isDemoMode }}>
            {children}
        </AuthContext.Provider>
    );
};
