<template>
  <div
    class="flex align-items-center flex-wrap md:px-8 py-4 border-top app-item-action">
    <div v-if="disabled" class="app-item-action-disabled"></div>
    <span v-if="icon" class="w-auto">
      <app-icon
        v-if="icon"
        class="mr-3 w-4 text-gray-400 dark:text-dark-500 text-lg"
        type="solid"
        :name="icon"></app-icon>
    </span>
    <div class="px-3 flex-1">
      <h6 class="app-item-action-label mb-1 dark:text-dark-100">{{ label }}</h6>
      <div v-if="description" class="text-sm text-gray-500 dark:text-dark-400">
        {{ description }}
      </div>
    </div>
    <div class="lg:w-auto min-w-min" :class="{ 'w-full mt-2': flexible }">
      <span>
        <slot></slot>
      </span>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    label: { required: true, default: false },
    description: { required: false, default: false },
    icon: { required: false, default: false },
    disabled: { required: false, default: false },
    flexible: { required: false, default: false },
  },
  data() {
    return {
      iconComponent: false,
    };
  },
  created() {
    if (this.icon) {
      import("@heroicons/vue/solid").then((module) => {
        this.iconComponent = module[this.icon];
      });
    }
  },
};
</script>
<style>
.app-item-action {
  position: relative;
  display: block;
}

.app-item-action-disabled {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.5);
  z-index: 9;
  @apply dark:bg-dark-800 dark:opacity-70;
}
</style>
