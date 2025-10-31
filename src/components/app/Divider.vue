<template>
  <div class="relative">
    <div class="absolute inset-0 flex items-center" aria-hidden="true">
      <div class="w-full border-t" :class="borderClasses[backgroundColor]" />
    </div>
    <div class="relative flex justify-center text-center">
      <span
        :class="bgClasses[backgroundColor]"
        class="px-4 text-sm text-gray-500 dark:text-dark-400 mx-4">
        <slot></slot>
      </span>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    backgroundColor: {
      required: false,
      default: "primary",
    },
  },
  data() {
    return {
      bgClasses: {
        primary: "bg-white dark:bg-dark-900",
        soft: "bg-gray-50 dark:bg-dark-800",
        light: "bg-gray-100 dark:bg-dark-700",
      },
      borderClasses: {
        primary: "border-gray-200 dark:border-dark-700",
        soft: "border-gray-200 dark:border-dark-700",
        light: "border-gray-200 dark:border-dark-700",
      },
    };
  },
};
</script>
