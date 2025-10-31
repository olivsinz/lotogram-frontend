<template>
  <div class="block">
    <app-select
      :type="type"
      v-model="val"
      source="users?shortly="
      :label="['name', 'surname']"
      :multiple="multiple">
      <template v-slot="props">
        {{ props.row.name }} {{ props.row.surname }}
      </template>
    </app-select>
  </div>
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
