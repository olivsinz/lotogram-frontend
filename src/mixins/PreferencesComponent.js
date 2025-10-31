import { mapGetters, mapActions, mapMutations } from "vuex";
import { ElMessage } from "element-plus";
export default {
  data() {
    return {
      errors: [],
    };
  },
  computed: {
    ...mapGetters(["currentUser", "userErrors", "loading", "permissions"]),
  },
  methods: {
    ...mapActions(["updateCurrentUser"]),
    ...mapMutations(["clearUserErrors"]),
    updateSettings(success = () => {}) {
      setTimeout(() => {
        this.updateCurrentUser({
          sync: true,
          success: () => {
            this.$message.success(this.$t("saved"));
            success();
          },
        });
      }, 100);
    },
  },
};
