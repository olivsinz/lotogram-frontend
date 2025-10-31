<template>
  <el-input @keyup="handleChange" :maxlength="32" v-model="val">
    <template #suffix>
      <app-icon v-if="loading" name="spinner" class="animate-spin"></app-icon>
      <app-icon
        v-else-if="errors.length > 0 && val != ''"
        class="text-red-500"
        type="duotone"
        name="triangle-exclamation"></app-icon>
    </template>
  </el-input>
  <div
    class="mt-2 flex gap-2 text-xs text-red-500 items-center"
    v-if="errors.length > 0">
    <div>
      <app-icon type="duotone" name="triangle-exclamation"></app-icon>
    </div>
    <span>
      {{ errors[0].message }}
    </span>
  </div>
</template>
<script>
export default {
  props: {
    modelValue: { required: false, default: "" },
  },
  computed: {
    val: {
      get() {
        return this.modelValue;
      },
      set(val) {
        this.$emit("update:modelValue", val);
      },
    },
  },
  data() {
    return {
      loading: false,
      timeout: null,
      errors: [],
    };
  },
  methods: {
    handleChange() {
      clearTimeout(this.timeout);
      if (this.val && this.val != "") {
        this.timeout = setTimeout(() => {
          this.check();
        }, 250);
      } else {
        this.errors = [];
        this.loading = false;
      }
    },
    check() {
      this.loading = true;
      this.$api.post(
        "me/bank-accounts/check-iban",
        {
          iban: this.val,
        },
        (response) => {
          this.loading = false;
          this.errors = [];
        },
        (code, errors) => {
          this.loading = false;
          this.errors = errors;
          this.$emit("checked");
        }
      );
    },
  },
  watch: {},
};
</script>
