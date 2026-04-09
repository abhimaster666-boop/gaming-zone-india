import { create } from "zustand";
import type { ListingPublic, UserPublic } from "../backend";

interface AppState {
  currentUser: UserPublic | null;
  isAuthenticated: boolean;
  pendingListing: ListingPublic | null;

  setCurrentUser: (user: UserPublic | null) => void;
  setIsAuthenticated: (v: boolean) => void;
  setPendingListing: (listing: ListingPublic | null) => void;
}

export const useStore = create<AppState>((set) => ({
  currentUser: null,
  isAuthenticated: false,
  pendingListing: null,

  setCurrentUser: (user) => set({ currentUser: user, isAuthenticated: !!user }),
  setIsAuthenticated: (v) => set({ isAuthenticated: v }),
  setPendingListing: (listing) => set({ pendingListing: listing }),
}));
