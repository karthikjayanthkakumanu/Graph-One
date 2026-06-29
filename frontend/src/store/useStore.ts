import { create } from 'zustand';
import { api } from '../services/api';

interface User {
  id: string;
  email: string;
  role: string;
}

interface Bookmark {
  id: string;
  user_id: string;
  item_type: string;
  item_id: string;
}

interface AppState {
  token: string | null;
  user: User | null;
  bookmarks: Bookmark[];
  theme: 'light' | 'dark';
  isLoadingBookmarks: boolean;
  
  // Theme
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;

  // Auth
  initAuth: () => Promise<void>;
  login: (token: string, user: User) => void;
  logout: () => void;

  // Bookmarks
  fetchBookmarks: () => Promise<void>;
  toggleBookmark: (itemType: string, itemId: string) => Promise<void>;
  isBookmarked: (itemType: string, itemId: string) => boolean;
}

export const useStore = create<AppState>((set, get) => ({
  token: null,
  user: null,
  bookmarks: [],
  theme: 'light',
  isLoadingBookmarks: false,

  setTheme: (theme) => {
    if (typeof window !== 'undefined') {
      const root = window.document.documentElement;
      if (theme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
      localStorage.setItem('theme', theme);
    }
    set({ theme });
  },

  toggleTheme: () => {
    const currentTheme = get().theme;
    const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
    get().setTheme(nextTheme);
  },

  initAuth: async () => {
    if (typeof window === 'undefined') return;
    
    // Theme initialization
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    get().setTheme(initialTheme);

    const token = localStorage.getItem('token');
    if (token) {
      try {
        set({ token });
        const res = await api.getMe();
        set({ user: res.user });
        // Fetch bookmarks on success
        get().fetchBookmarks();
      } catch (err) {
        console.warn('[Store] Token verify failed, logging out:', err);
        get().logout();
      }
    }
  },

  login: (token, user) => {
    localStorage.setItem('token', token);
    set({ token, user });
    get().fetchBookmarks();
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ token: null, user: null, bookmarks: [] });
  },

  fetchBookmarks: async () => {
    if (!get().token) return;
    set({ isLoadingBookmarks: true });
    try {
      const res = await api.getBookmarks();
      set({ bookmarks: res.bookmarks || [] });
    } catch (err) {
      console.error('[Store] Failed to fetch bookmarks:', err);
    } finally {
      set({ isLoadingBookmarks: false });
    }
  },

  toggleBookmark: async (itemType, itemId) => {
    if (!get().token) {
      alert('Please log in to bookmark items.');
      return;
    }

    const currentBookmarks = get().bookmarks;
    const existingIndex = currentBookmarks.findIndex(
      b => b.item_type === itemType && b.item_id === itemId
    );

    // Optimistic Update
    let updatedBookmarks = [...currentBookmarks];
    if (existingIndex !== -1) {
      // Remove
      updatedBookmarks.splice(existingIndex, 1);
      set({ bookmarks: updatedBookmarks });
      try {
        await api.removeBookmark(itemType, itemId);
      } catch (err) {
        console.error('[Store] Fail to remove bookmark, reverting:', err);
        set({ bookmarks: currentBookmarks });
      }
    } else {
      // Add
      const tempId = `temp-${Date.now()}`;
      const tempBookmark: Bookmark = {
        id: tempId,
        user_id: get().user?.id || '',
        item_type: itemType,
        item_id: itemId
      };
      updatedBookmarks.push(tempBookmark);
      set({ bookmarks: updatedBookmarks });
      try {
        const res = await api.addBookmark(itemType, itemId);
        // Replace temp bookmark with server copy
        set({
          bookmarks: get().bookmarks.map(b => b.id === tempId ? res.bookmark : b)
        });
      } catch (err) {
        console.error('[Store] Fail to add bookmark, reverting:', err);
        set({ bookmarks: currentBookmarks });
      }
    }
  },

  isBookmarked: (itemType, itemId) => {
    return get().bookmarks.some(b => b.item_type === itemType && b.item_id === itemId);
  }
}));
