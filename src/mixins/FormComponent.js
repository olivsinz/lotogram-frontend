export default {
  props: {
    modelValue: {
      required: true,
    },
    step: {
      required: false,
      default: 1,
    },
    hiddens: {
      required: false,
      default: [],
    },
  },
  computed: {
    form: {
      get() {
        return this.modelValue;
      },
      set() {
        this.$emit("update:modelValue");
      },
    },
  },
};
