import { mapGetters } from "vuex";
export default {
  props: {
    size: {
      required: false,
      default: "md",
    },
    rounded: {
      required: false,
      default: false,
    },
    color: {
      required: false,
      default: "primary",
    },
    disabled: {
      required: false,
      default: false,
    },
    disabledLight: {
      required: false,
      default: false,
    },
    prefixIcon: {
      required: false,
      default: false,
    },
    suffixIcon: {
      required: false,
      default: false,
    },
    fulled: {
      required: false,
      default: false,
    },
    type: {
      required: false,
      default: "light", //light, solid
    },
    loading: {
      required: false,
      default: false,
    },
    flexible: {
      required: false,
      default: false,
    },
    smFlexible: {
      required: false,
      default: false,
    },
  },
  data() {
    return {
      id: "app-button-" + Math.floor(Math.random() * 1000000 + 1),
      prefixIconComponent: false,
      suffixIconComponent: false,
    };
  },
  created() {},
  methods: {
    focus() {
      console.log("focus");
      this.$refs[this.id].focus();
    },
  },
  computed: {
    ...mapGetters(["theme"]),
  },
};