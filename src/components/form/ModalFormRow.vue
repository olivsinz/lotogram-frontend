<template>
  <div class="flex items-center space-x-4">
    <div class="w-auto flex items-center">
      <app-icon class="text-2xl text-indigo-400" :name="icon"></app-icon>
    </div>
    <div class="flex-1">
      <small>
        {{ header }}
      </small>
      <span class="block font-bold">
        {{ main }}
      </span>
      <small>
        {{ footer }}
      </small>
    </div>
    <slot></slot>
  </div>
</template>

<script>
export default {
  props: {
    header: {
      required: false,
      default: false,
    },
    main: {
      required: false,
      default: false,
    },
    footer: {
      required: false,
      default: false,
    },
    icon: {
      required: false,
      default: false,
    },
  },
};
</script>
