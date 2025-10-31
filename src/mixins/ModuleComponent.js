import Fuller from "@/components/app/Fuller";
import { mapGetters } from "vuex";

export default {
  components: {
    Fuller,
  },
  props: {
    modelValue: {
      type: Boolean,
      default: false,
    },
    form: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      loading: false,
      errors: [],
    };
  },
  computed: {
    ...mapGetters(["currentUser"]),
    visible: {
      get() {
        return this.modelValue;
      },
      set(value) {
        this.$emit("update:modelValue", value);
      },
    },
  },
  watch: {
    visible(value) {
      if (value) {
        this.formTemplate = { ...this.form };
      }
    },
  },
  created() {},
  methods: {
    show() {
      this.formTemplate = { ...this.form };
      this.visible = true;
    },
    hide() {
      this.visible = false;
    },
    add() {
      this.loading = true;
      this.$api.post(
        this.endpoint,
        this.formTemplate,
        (response) => {
          this.formTemplate = { ...formTemplate };
          this.$emit("add", response.data.data);
          this.hide();
          this.errors = [];
          this.loading = false;
        },
        (code, errors) => {
          this.errors = errors;
          this.loading = false;
        }
      );
    },
    edit() {
      this.loading = true;
      this.$api.post(
        this.endpoint + this.formTemplate.id,
        this.formTemplate,
        (response) => {
          this.formTemplate = { ...formTemplate };
          this.$emit("update", response.data.data);
          this.hide();
          this.errors = [];
          this.loading = false;
        },
        (code, errors) => {
          this.errors = errors;
          this.loading = false;
        }
      );
    },
  },
};
