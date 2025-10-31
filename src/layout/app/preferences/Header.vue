<template>
  <div class="md:px-8 px-0 pt-2 pb-4 xl:pb-0">
    <div class="flex md:flex-row flex-col-reverse">
      <div class="flex-1 pb-2 md:pr-8">
        <h5 class="text-2xl dark:text-white mb-2 mt-8 font-bold">
          <slot></slot>
          {{ title }}
        </h5>
        <small class="text-gray-600 text-md dark:text-dark-200">
          {{ description }}
        </small>
      </div>
      <div class="w-auto xl:flex hidden justify-center">
        <app-svg style="width: 180px" :src="image"></app-svg>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    title: {
      required: false,
      default: "",
    },
    description: {
      required: false,
      default: "",
    },
    image: {
      required: false,
      default: "",
    },
    image: {
      required: false,
      default: "",
    },
  },
  data() {
    return {};
  },
};
</script>
