export default {
  state: () => ({
    uncompletedJobs: localStorage.getItem("uncompletedJobs")
      ? JSON.parse(localStorage.getItem("uncompletedJobs"))
      : [],
  }),
  mutations: {
    setUncompletedJobs(state, payload) {
      state.uncompletedJobs = payload;
      localStorage.setItem("uncompletedJobs", JSON.stringify(payload));
    },
  },
  actions: {},
  getters: {
    uncompletedJobs: (state) => state.uncompletedJobs,
  },
};
