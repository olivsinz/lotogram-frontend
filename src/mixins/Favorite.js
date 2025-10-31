import API from "@/utils/API";
import { mapGetters, mapActions } from "vuex";

export default {
    data() {
        return {
            favoriteLoading: false,
        }
    },
    computed: {
        ...mapGetters(["currentUser"]),
        isFavorited() {
            return this.currentUser?.favourites?.find(
                (item) => item.id == this.product.id
            );
        },
    },
    methods: {
        ...mapActions(["updateCurrentUser"]),
        toggleFavorites() {
            if (this.isFavorited) {
                this.removeFromFavorites();
            } else {
                this.addToFavorites();
            }
        },
        addToFavorites() {
            this.favoriteLoading = true;
            API.post(
                "me/favourites",
                {
                    product: this.product,
                },
                (response) => {
                    this.currentUser.favourites.push(this.product);
                    this.updateCurrentUser({ sync: false });
                    this.favoriteLoading = false;
                },
                () => {
                    this.favoriteLoading = false;
                }
            );
        },
        removeFromFavorites() {
            this.favoriteLoading = true;
            API.delete(
                "me/favourites",
                {
                    product: this.product,
                },
                (response) => {
                    this.currentUser.favourites = this.currentUser.favourites.filter(
                        (item) => item.id !== this.product.id
                    );
                    this.updateCurrentUser({ sync: false });
                    this.favoriteLoading = false;
                },
                () => {
                    this.favoriteLoading = false;
                }
            );
        },
    },
};