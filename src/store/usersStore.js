import { create } from "zustand";

export const useUsersStore = create((set, get) => ({
  users: [],
  total: 0,
  limit: 10,
  skip: 0,
  searchQuery: "",
  loading: false,
  error: null,
  cache: {},

  fetchUsers: async () => {
    const { limit, skip, searchQuery, cache } = get();
    const cacheKey = JSON.stringify({ limit, skip, searchQuery });
    if (cache[cacheKey]) {
      set({ users: cache[cacheKey].users, total: cache[cacheKey].total });
      return;
    }

    set({ loading: true, error: null });
    try {
      const endpoint = searchQuery
        ? `https://dummyjson.com/users/search?q=${encodeURIComponent(searchQuery)}&limit=${limit}&skip=${skip}`
        : `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;

      const response = await fetch(endpoint);
      const data = await response.json();

      set((state) => ({
        users: data.users,
        total: data.total,
        loading: false,
        cache: { ...state.cache, [cacheKey]: { users: data.users, total: data.total } },
      }));
    } catch (err) {
      set({ loading: false, error: "Failed to load users" });
    }
  },

  setSearchQuery: (query) => set({ searchQuery: query, skip: 0 }),
  setSkip: (skip) => set({ skip }),
}));
