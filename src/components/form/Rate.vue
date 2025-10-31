<template>
  <div class="flex space-x-2">
    <div v-for="item in 5" @click="select(item)">
      <app-icon
        class="hover:scale-110 cursor-pointer"
        :type="value >= item ? 'solid' : 'light'"
        :class="
          value >= item
            ? 'text-orange-500 text-' + size
            : 'text-gray-900 text-' + size
        "
        name="star"></app-icon>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    modelValue: {
      required: true,
      default: 0,
    },
    size: {
      required: false,
      default: "xl",
    },
    clickable: {
      required: false,
      default: true,
    },
  },
  data() {
    return {};
  },
  methods: {
    select(value) {
      if (this.clickable == true) {
        this.value = value;
      }
    },
  },
  computed: {
    value: {
      get() {
        return this.modelValue;
      },
      set(value) {
        this.$emit("update:modelValue", value);
      },
    },
  },
};
</script>
