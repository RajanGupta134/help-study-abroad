import { create } from "zustand";

export const useProductsStore = create((set, get) => ({
  products: [],
  total: 0,
  limit: 10,
  skip: 0,
  searchQuery: "",
  category: "",
  loading: false,
  error: null,
  cache: {},

  fetchProducts: async () => {
    const { limit, skip, searchQuery, category, cache } = get();
    const cacheKey = JSON.stringify({ limit, skip, searchQuery, category });

    if (cache[cacheKey]) {
      set({
        products: cache[cacheKey].products,
        total: cache[cacheKey].total,
      });
      return;
    }

    set({ loading: true, error: null });
    try {
      let endpoint = "";

      if (searchQuery) {
        endpoint = `https://dummyjson.com/products/search?q=${encodeURIComponent(searchQuery)}&limit=${limit}&skip=${skip}`;
      } else if (category) {
        endpoint = `https://dummyjson.com/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`;
      } else {
        endpoint = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
      }

      const res = await fetch(endpoint);
      if (!res.ok) throw new Error("Failed to fetch products");
      const data = await res.json();

      set((state) => ({
        products: data.products,
        total: data.total,
        loading: false,
        cache: {
          ...state.cache,
          [cacheKey]: { products: data.products, total: data.total },
        },
      }));
    } catch (err) {
      set({ loading: false, error: err.message || "Error fetching products" });
    }
  },

  setSearchQuery: (query) => set({ searchQuery: query, skip: 0 }),
  setCategory: (cat) => set({ category: cat, skip: 0 }),
  setSkip: (skip) => set({ skip }),
}));
