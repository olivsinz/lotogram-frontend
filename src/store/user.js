import API from "@/utils/API";

const get = require("lodash.get");
let user = null;

if (localStorage.getItem("user") != null) {
  if (localStorage.getItem("agentMode") && window.self !== window.top) {
    user = {
      ...JSON.parse(localStorage.getItem("agentModeUser")),
      ...JSON.parse(localStorage.getItem("user")),
    };
  } else {
    user = JSON.parse(localStorage.getItem("user"));
  }
}

export default {
  state: () => ({
    loading: false,
    refreshTokenLoading: false,
    user: { ...user },
    currentUser:
      localStorage.getItem("user") != null
        ? JSON.parse(localStorage.getItem("user"))
        : null,
    config: {},
    favorites: {},
    modules: {},
    settings:
      localStorage.getItem("settings") != null
        ? JSON.parse(localStorage.getItem("settings"))
        : null,
    loginErrors: null,
    userErrors: null,
  }),
  mutations: {
    setUser(state, payload) {
      state.currentUser = payload;
      localStorage.setItem("user", JSON.stringify(payload));
    },
    setLogout(state) {
      state.currentUser = null;
    },
    setConfig(state, payload) {
      state.config = payload;
    },
    setFavorites(state, payload) {
      state.favorites = payload;
    },
    addFavorites(state, payload) {
      state.favorites.push(payload);
    },
    setModules(state, payload) {
      state.modules = payload;
    },
    setSettings(state, payload) {
      state.settings = payload;
    },
    setSettingValue(state, payload) {
      state.settings = payload;
    },
    setLoading(state, payload) {
      state.loading = payload;
    },
    setRefreshTokenLoading(state, payload) {
      state.refreshTokenLoading = payload;
    },
    setLoginErrors(state, payload) {
      state.loginErrors = payload;
    },
    setUserErrors(state, payload) {
      state.userErrors = payload;
    },
    clearLoginErrors(state) {
      state.loginErrors = null;
    },
    clearUserErrors(state, payload) {
      state.userErrors = null;
    },
  },
  actions: {
    login({ commit }, payload) {
      commit("setLoading", true);
      commit("clearLoginErrors");

      API.login(
        payload,
        (response) => {
          let user = response.data.data;
          if ((!user.is_tfa || payload.is_tfa) && payload.remember_me) {
            API.remember(user);
            //Set Remember User
            user.settings =
              typeof user.settings == "object"
                ? user.settings
                : JSON.parse(user.settings);
          }
          //Set User
          user.langueage = "tr";
          commit("setUser", user);
          commit("setLoading", false);
        },
        (status, errors) => {
          localStorage.removeItem("user");
          commit("setLoginErrors", errors);
          commit("setLoading", false);
        }
      );
    },
    signout({ commit, getters }) {
      commit("setLogout");
      localStorage.removeItem("user");
      return true;
    },
    getConfig({ commit }, payload) {
      commit("setConfig", payload);
    },
    getFavorites({ commit }, payload) {
      commit("setFavorites", payload);
    },
    getModules({ commit }, payload) {
      commit("setModules", payload);
    },
    updateCurrentUser(
      { commit, getters },
      params = { sync: true, success: () => { }, failed: () => { } }
    ) {
      commit("setLoading", true);
      let user = getters.currentUser;
      let data = {
        id: user.id,
        settings:
          typeof user.settings == "object"
            ? user.settings
            : JSON.parse(user.settings),
      };
      if (user.first_name) data.first_name = user.first_name;
      if (user.last_name) data.last_name = user.last_name;
      if (user.email) data.email = user.email;
      if (user.phone) data.phone = user.phone;
      if (user.national_id) data.national_id = user.national_id;
      if (user.birth_date) data.birth_date = user.birth_date;
      if (params.sync) {
        API.put(
          "me",
          data,
          (response) => {
            localStorage.setItem("user", JSON.stringify(getters.currentUser));
            commit("setUser", getters.currentUser);
            commit("clearUserErrors");
            commit("setLoading", false);
            if (params.success) params.success();
          },
          (code, errors) => {
            commit("setUserErrors", errors);
            commit("setLoading", false);
            commit("setUser", JSON.parse(localStorage.getItem("user")));
            if (params.failed) params.failed(code, errors);
          }
        );
      } else {
        localStorage.setItem("user", JSON.stringify(getters.currentUser));
        commit("setUser", getters.currentUser);
        commit("clearUserErrors");
        commit("setLoading", false);
      }
    },
  },
  getters: {
    user: (state) => state.user,
    currentUser: (state) => state.currentUser,
    favorites: (state) => state.favorites,
    modules: (state) => state.modules,
    config: (state) => state.config,
    settings: (state) => state.settings,
    loading: (state) => state.loading,
    refreshTokenLoading: (state) => state.refreshTokenLoading,
    loginErrors: (state) => state.loginErrors,
    userErrors: (state) => state.userErrors,
  },
};
