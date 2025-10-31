<template>
  <div class="app-label mb-4">
    <div class="mb-1">
      <small
        class="block tracking-wider text-gray-500 dark:text-dark-400 uppercase mb-2">
        {{ label }}:</small
      >
      <div class="font-medium text-sm flex items-center">
        <div class="w-auto pr-1 pt-0.5" v-if="icon">
          <app-icon
            class="mr-2 text-gray-400 dark:text-dark-500 w-4 flex justify-center"
            :name="icon"></app-icon>
        </div>
        <div class="flex-1 dark:text-gray-100">
          <div v-if="text && text != ''">
            <slot></slot>
          </div>
          <div v-else>&mdash;</div>
        </div>
      </div>
      <span v-if="description" class="flex mt-3 items-top font-normal">
        <span
          class="text-sm text-gray-500 dark:text-dark-400"
          :class="showText ? 'app-long-text' : ''"
          @click="showFullText">
          <app-icon
            name="circle-info"
            class="mr-2 text-gray-400 dark:text-dark-500"></app-icon>
          {{ description }}
        </span>
      </span>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    label: { required: false, default: false },
    icon: { required: false, default: false },
    text: { required: false, default: false },
    description: { required: false, default: false },
    showMore: { required: false, default: false },
  },
  data() {
    return {
      showText: true,
    };
  },
  created() {},
  methods: {
    showFullText() {
      if (this.showMore == true) {
        this.showText = !this.showText;
      }
    },
  },
};
</script>
<style>
.app-label:last-child {
  margin-bottom: 0 !important;
}
@media only screen and (max-width: 640px) {
  .app-long-text {
    width: calc(100vw - 60px) !important;
    white-space: nowrap;
    overflow: hidden !important;
    text-overflow: ellipsis;
  }
}
</style>
