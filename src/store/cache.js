export default {
  state: () => ({
    cache: localStorage.getItem("cache")
      ? JSON.parse(localStorage.getItem("cache"))
      : null,
  }),
  mutations: {
    setCache(state, payload) {
      state.cache = payload;
      localStorage.setItem("cache", JSON.stringify(payload));
    },
    clearCache(state, payload) {
      state.cache = null;
      localStorage.removeItem("cache");
    },
  },
  actions: {},
  getters: {
    cache: (state) => state.cache,
  },
};
