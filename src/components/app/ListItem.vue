<template>
  <div class="flex space-x-4 items-center align-items-center pointer">
    <slot v-if="!label" name="label"></slot>
    <div
      v-if="icon"
      class="rounded-xl flex items-center justify-center h-12 w-12 bg-indigo-50">
      <app-icon
        :name="icon"
        class="text-indigo-500 text-xl"
        type="duotone"></app-icon>
    </div>
    <div class="flex-1" v-if="label">
      <h6
        class="font-medium text-black dark:text-white mb-1"
        style="font-size: 16px">
        {{ label }}
      </h6>
      <span
        v-if="description"
        class="block text-gray-500 dark:text-dark-400 font-normal"
        >{{ description }}</span
      >
    </div>
  </div>
</template>
<script>
export default {
  props: {
    label: { required: false, default: false },
    icon: { required: false, default: false },
    description: { required: false, default: false },
  },
  data() {
    return {};
  },
  created() {},
};
</script>
