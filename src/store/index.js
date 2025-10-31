import { createStore } from "vuex";
import user from "./user";
import app from "./app";
import basket from "./basket";
import cache from "./cache";
import cart from "./cart";
import enums from "./enums";

export default createStore({
  state: {},
  mutations: {},
  actions: {},
  modules: {
    user,
    app,
    basket,
    cache,
    cart,
    enums,
  },
});
