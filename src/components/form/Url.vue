<template>
  <el-input
    :placeholder="placeholder"
    :maxlength="maxlength"
    @update:modelValue="handleChange"
    v-model="val">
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
    placeholder: {default: false, required: false},
    ownerId: { required: false, default: false },
    ownerType: { required: false, default: false },
    modelValue: { required: false, default: "" },
    text: { required: false, default: "" },
    maxlength: { required: false, default: 256 },
  },
  computed: {
    val: {
      get() {
        return this.modelValue;
      },
      set(newVal) {
        if (this.editable) {
          let trMap = {
            çÇ: "c",
            ğĞ: "g",
            şŞ: "s",
            üÜ: "u",
            ıİ: "i",
            öÖ: "o",
          };
          for (let key in trMap) {
            newVal = newVal.replace(
              new RegExp("[" + key + "]", "g"),
              trMap[key]
            );
          }
          newVal = newVal
            .replace(/[^-a-zA-Z0-9\s]+/gi, "")
            .replace(/\s/gi, "-")
            .replace(/[-]+/gi, "-")
            .toLowerCase();
        }
        this.$emit("update:modelValue", newVal.substring(0, this.maxlength));
      },
    },
  },
  data() {
    return {
      editable: true,
      loading: false,
      timeout: null,
      errors: [],
    };
  },
  methods: {
    handleChange() {
      this.editable = false;
      if (this.ownerId && this.ownerType) {
        clearTimeout(this.timeout);
        if (this.val && this.val != "") {
          this.timeout = setTimeout(() => {
            this.check();
          }, 250);
        } else {
          this.errors = [];
          this.loading = false;
        }
      }
    },
    check() {
      this.loading = true;
      this.$api.post(
        "metas/" + this.ownerType + "/" + this.ownerId + "/url-check",
        {
          url: this.val,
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
  watch: {
    text(text) {
      if (this.editable) this.val = text;
    },
  },
};
</script>
