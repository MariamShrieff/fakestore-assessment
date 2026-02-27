'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { LocalUser } from '@/lib/types';

type AuthState = {
  token: string | null;
  username: string | null;
  isAuthed: boolean;
  loginLocal: (args: { token: string; username: string }) => void;
  logout: () => void;

  // local signup storage (since FakeStore has no signup)
  localUsers: Record<string, LocalUser>;
  signupLocal: (args: { username: string; password: string }) => { ok: boolean; message?: string };
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      username: null,
      isAuthed: false,
      localUsers: {},

      loginLocal: ({ token, username }) =>
        set({ token, username, isAuthed: true }),

      logout: () => set({ token: null, username: null, isAuthed: false }),

      signupLocal: ({ username, password }) => {
        const users = get().localUsers;
        if (users[username]) return { ok: false, message: 'Username already exists.' };
        const next: Record<string, LocalUser> = {
          ...users,
          [username]: { username, password, createdAt: new Date().toISOString() },
        };
        set({ localUsers: next });
        return { ok: true };
      },
    }),
    {
      name: 'fakestore_auth_v1',
      partialize: (s) => ({
        token: s.token,
        username: s.username,
        isAuthed: s.isAuthed,
        localUsers: s.localUsers,
      }),
    },
  ),
);
