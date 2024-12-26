import { atom } from "jotai";

// Atom for authentication status
export const isAuthenticatedAtom = atom(false);

// Atom for storing user data
export const userAtom = atom(null);

// Atom for storing auth token
export const authTokenAtom = atom(null);

export const userEmailAtom = atom("");
export const userRoleAtom = atom("");
