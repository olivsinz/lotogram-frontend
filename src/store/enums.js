export default {
    state: () => ({
        enums: localStorage.getItem("enums")
            ? JSON.parse(localStorage.getItem("enums"))
            : [],
    }),
    mutations: {
        setEnums(state, payload) {
            state.enums = payload;
            localStorage.setItem("enums", JSON.stringify(payload));
        },
        clearEnums(state, payload) {
            state.enums = [];
            localStorage.removeItem("enums");
        },
    },
    actions: {},
    getters: {
        enums: (state) => state.enums,
    },
};
