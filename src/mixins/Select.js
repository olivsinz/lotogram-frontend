import Portable from "@/components/module/Portable";

export default {
  components: {
    Portable,
  },
  props: {
    modelValue: {
      required: true,
    },
    ownerType: {
      required: false,
      default: "ticket",
    },
  },
  data() {
    return {
      formTemplate: formTemplate,
      formComponent: FormPreview,
      form: {},
      visible: false,
    };
  },
  computed: {
    val: {
      get() {
        return this.modelValue;
      },
      set(value) {
        this.$emit("update:modelValue", value);
      },
    },
  },
  methods: {
    edit(form) {
      this.visible = true;
      this.form = {
        ...form,
      };
    },
    refresh() {
      this.$refs.result.refresh();
    },
    handleSave(form) {
      this.refresh();
    },
    handleUpdate() {
      this.refresh();
    },
    showNew() {
      this.visible = true;
    },
    remove() {},
  },
};
