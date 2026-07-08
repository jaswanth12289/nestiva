import { create } from 'zustand';

interface FavoritesState {
  savedPropertyIds: string[];
  savedJobIds: string[];
  toggleProperty: (id: string) => void;
  toggleJob: (id: string) => void;
  isPropertySaved: (id: string) => boolean;
  isJobSaved: (id: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  savedPropertyIds: ['prop1'], // default saved item
  savedJobIds: ['j1'],
  toggleProperty: (id: string) =>
    set((state) => ({
      savedPropertyIds: state.savedPropertyIds.includes(id)
        ? state.savedPropertyIds.filter((item) => item !== id)
        : [...state.savedPropertyIds, id],
    })),
  toggleJob: (id: string) =>
    set((state) => ({
      savedJobIds: state.savedJobIds.includes(id)
        ? state.savedJobIds.filter((item) => item !== id)
        : [...state.savedJobIds, id],
    })),
  isPropertySaved: (id: string) => get().savedPropertyIds.includes(id),
  isJobSaved: (id: string) => get().savedJobIds.includes(id),
}));
