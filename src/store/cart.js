const cart = {
    session: null,
    items: [],
};

export default {
    state: () => ({
        cart: localStorage.getItem("cart")
            ? JSON.parse(localStorage.getItem("cart"))
            : { ...cart },
    }),
    mutations: {
        clearCart(state) {
            state.cart = cart;
            localStorage.removeItem("cart");
        },
        setCart(state, payload) {
            state.cart = payload;
            localStorage.setItem("cart", JSON.stringify(payload));
        },
    },
    actions: {},
    getters: {
        cart: (state) => state.cart,
    },
};
