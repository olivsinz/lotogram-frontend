<template>
  <div class="block">
    <app-select
      v-model="val"
      :source="'categories?shortly=&owner=' + owner"
      :label="['name']">
      <template v-slot="props">{{ props.row.name }}</template>
    </app-select>
  </div>
</template>
<script>
export default {
  props: {
    modelValue: { required: true, default: null },
    multiple: { required: false, default: false },
    owner: { required: true },
  },
  data() {
    return {};
  },
  created() {},
  computed: {
    val: {
      set(val) {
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
<style>
.el-select {
  width: 100%;
}
</style>
