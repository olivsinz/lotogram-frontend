<template>
  <app-select
    class="no-frame"
    :type="type"
    v-model="val"
    source="cache/currencies"
    :label="['code']"
    :filterable="false"
    :multiple="multiple">
    <template v-slot="props">
      {{ props.row.code }}
    </template>
  </app-select>
</template>
<script>
export default {
  props: {
    modelValue: { required: true, default: null },
    multiple: { required: false, default: false },
    type: { required: false, default: "select" },
  },
  data() {
    return {};
  },
  created() {},
  computed: {
    val: {
      set(val) {
        this.$emit("change", val);
        this.$emit("update:modelValue", val);
      },
      get() {
        return this.modelValue;
      },
    },
  },
  methods: {},
};
</script>
