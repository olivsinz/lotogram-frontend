<template>
  <div class="flex items-center w-36">
    <div
      @click="prev"
      :class="value == min ? 'text-red-500' : ''"
      class="h-10 w-10 rounded-full cursor-pointer flex justify-center items-center bg-gray-100 text-gray-700 dark:text-dark-200 dark:bg-dark-700">
      <app-icon :name="value == min ? 'trash' : 'hyphen'"></app-icon>
    </div>
    <div class="flex-1">
      <input
        v-model="value"
        @keydown="handleKeyDown"
        class="h-12 flex text-center items-center px-4 border-0 w-full focus:outline-hidden focus:outline-0 focus:border-0 dark:bg-dark-800" />
    </div>
    <div
      @click="next"
      :class="value == max ? 'opacity-50 cursor-not-allowed' : ''"
      class="h-10 w-10 rounded-full cursor-pointer flex justify-center items-center bg-gray-100 text-gray-700 dark:text-dark-200 dark:bg-dark-700">
      <app-icon name="plus"></app-icon>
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
    min: {
      required: false,
      default: 0,
    },
    max: {
      required: true,
      default: 999999,
    },
  },
  data() {
    return {};
  },
  methods: {
    prev() {
      if (this.value != this.min - 1) {
        this.value--;
      } else {
        this.$emit('deleted');
      };
    },
    next() {
      if (this.value != this.max) this.value++;
    },
    handleKeyDown(event) {
      if (event.key === '-') {
        event.preventDefault();
      }
    }
  },
  computed: {
    value: {
      get() {
        return this.modelValue ? parseInt(this.modelValue) : 0;
      },
      set(value) {
        this.$emit("update:modelValue", parseInt(value));
        this.$emit("change", parseInt(value));
      },
    },
  },
};
</script>
