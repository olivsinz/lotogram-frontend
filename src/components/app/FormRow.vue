<template>
  <div :id="ref" :class="hide ? 'hidden' : ''" class="app-form-row mb-5">
    <div class="form-group">
      <label
        v-if="label"
        class="block text-sm text-gray-900 dark:text-dark-50 font-medium">
        <span v-if="requiredField" class="app-form-row-required">*</span>
        {{ label }}:
      </label>
      <div class="mt-2.5">
        <slot></slot>
      </div>
      <span v-if="description" class="flex mt-3 items-top font-normal">
        <span class="text-sm text-gray-500 dark:text-dark-400">
          <app-icon
            name="circle-info"
            class="mr-2 text-gray-400 dark:text-dark-500"></app-icon>
          {{ description }}
        </span>
      </span>
    </div>
  </div>
</template>

<style>
.app-form-row .el-select {
  width: 100%;
}
.app-form-row .el-autocomplete {
  width: 100%;
}
.app-form-row .el-date-editor {
  width: 100% !important;
}
</style>
<script>
export default {
  props: {
    hide: { required: false, default: false },
    label: { required: false },
    description: { required: false },
    requiredField: { required: false, default: false },
  },
  data() {
    return {
      ref: "formrow" + Math.floor(Math.random() * 1000000000).toString(),
    };
  },
  computed: {
    hidden: {
      get() {
        if (!this.hide) {
          this.$nextTick(() => {
            setTimeout(() => {
              let element = document.getElementById(this.ref);
              element.scrollIntoView({ behavior: "smooth" });
            }, 250);
          });
        }
        return this.hide;
      },
      set(value) {
        this.$emit("update:hide", value);
      },
    },
  },
};
</script>
