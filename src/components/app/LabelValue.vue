<template>
  <div class="app-label mb-4">
    <div class="flex flex-col sm:flex-row justify-between">
      <div class="mr-2 flex items-center">
        <div class="pt-0.5 w-6" v-if="icon">
          <app-icon
              class="mr-2 text-gray-400 dark:text-dark-500"
              :name="icon"></app-icon>
        </div>
        <small
            class="tracking-wider text-gray-500 dark:text-dark-400 uppercase" :class="labelClass">
          {{ label }}</small
        >
      </div>
      <div class="flex-1 dark:text-gray-100 text-right">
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
</template>
<script>
export default {
  props: {
    label: { required: false, default: false },
    icon: { required: false, default: false },
    text: { required: false, default: false },
    description: { required: false, default: false },
    showMore: { required: false, default: false },
    labelClass: {required: false, default: ''},
    textClass: {required: false, default: ''}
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
