import { create } from 'zustand';
import { Wonderkid } from '@/data/wonderkidsData';

interface AppState {
  savedAnalyses: string[];
  bookmarks: Wonderkid[];
  compareCart: Wonderkid[];
  
  // Actions
  addBookmark: (player: Wonderkid) => void;
  removeBookmark: (id: string) => void;
  addToCompare: (player: Wonderkid) => void;
  removeFromCompare: (id: string) => void;
  clearCompare: () => void;
}

export const useStore = create<AppState>((set) => ({
  savedAnalyses: [
    'Japan U23 Tactical Analysis vs France U23',
    'J1 League Pressing Intensity Report Q1 2026'
  ],
  bookmarks: [],
  compareCart: [],
  
  addBookmark: (player) => set((state) => ({ 
    bookmarks: state.bookmarks.find(p => p.id === player.id) ? state.bookmarks : [...state.bookmarks, player] 
  })),
  
  removeBookmark: (id) => set((state) => ({ 
    bookmarks: state.bookmarks.filter(p => p.id !== id) 
  })),
  
  addToCompare: (player) => set((state) => {
    // Max 3 players for comparison to fit in UI elegantly
    if (state.compareCart.length >= 3) return state;
    return {
      compareCart: state.compareCart.find(p => p.id === player.id) ? state.compareCart : [...state.compareCart, player]
    };
  }),
  
  removeFromCompare: (id) => set((state) => ({ 
    compareCart: state.compareCart.filter(p => p.id !== id) 
  })),

  clearCompare: () => set({ compareCart: [] })
}));
