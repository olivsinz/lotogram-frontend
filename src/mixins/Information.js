import { mapGetters } from "vuex";
import Emitter from "@/utils/Emitter";

export default {
  props: {
    modelValue: {
      required: true,
    },
    type: {
      required: false,
      default: "card",
    },
  },
  data() {
    return {};
  },
  created() {
    Emitter.on("twoFactorActivated", this.clearGuardedEndpointErrors);
    Emitter.on("closeModal", this.clearErrors);
  },
  watch: {
    informations(val) {
      if (
        val &&
        Object.keys(val).length > 0 &&
        val[0].key != "guarded_endpoint"
      ) {
        // this.scrollToErrors();
      }
    },
  },
  methods: {
    clearGuardedEndpointErrors() {
      if (this.errors.length > 0 && this.errors[0].key == "guarded_endpoint") {
        this.clearErrors();
      }
    },
    clearErrors() {
      this.$emit("close");
      this.informations = [];
    },
    openPreferences() {
      Emitter.emit("openPreferences", { activeMenu: "account" });
    },
    scrollToErrors() {
      this.$nextTick(() => {
        if (this.$refs["information-body"]) {
          window.scrollTo({
            behavior: "smooth",
            top:
              this.$refs["information-body"].getBoundingClientRect().top -
              document.body.getBoundingClientRect().top -
              200,
          });
        }
      });
    },
  },
  computed: {
    ...mapGetters(["currentUser"]),
    informations: {
      set() {
        this.$emit("update:modelValue", []);
      },
      get() {
        return this.modelValue;
      },
    },
  },
};