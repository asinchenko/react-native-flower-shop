import { atom } from "jotai";

// Atom for storing user data
export const userAtom = atom(null);

// Atom for storing auth token
export const accessTokenAtom = atom(null);
export const refreshTokenAtom = atom(null);

export const userDetailsAtom = atom(null);

// Atom for authentication state (read/write)
export const isAuthenticatedAtom = atom(
  (get) => !!get(accessTokenAtom), // Вычисляемое значение
  (get, set, newValue) => {
    if (newValue) {
      // Если авторизуем, ничего не делаем
      set(accessTokenAtom, newValue.accessToken);
      set(refreshTokenAtom, newValue.refreshToken);
    } else {
      // Если разлогиниваем, очищаем токены
      set(accessTokenAtom, null);
      set(refreshTokenAtom, null);
    }
  }
);
