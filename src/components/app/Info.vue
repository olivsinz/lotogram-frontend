<template>
  <div
    :class="[colors[color].background, { 'rounded-2xl': rounded }]"
    class="p-6 space-x-6 flex items-center">
    <div v-if="icon" class="w-auto pl-3">
      <app-icon
        type="duotone"
        :name="icon"
        class="text-4xl"
        :class="colors[color].icon"></app-icon>
    </div>
    <div class="flex-1">
      <h2 class="font-bold dark:text-black" v-if="title">
        {{ title }}
      </h2>
      <small v-if="description" class="text-gray-500">{{ description }}</small>
      <template v-else-if="$slots.description">
        <slot name="description"></slot>
      </template>
    </div>
    <div v-if="$slots.action" class="w-auto">
      <slot name="action"></slot>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    icon: {
      required: false,
      default: null,
    },
    title: {
      required: false,
      default: null,
    },
    description: {
      required: false,
      default: null,
    },
    color: {
      required: false,
      default: "primary",
    },
    rounded: {
      required: false,
      default: false,
    },
  },
  data() {
    return {
      colors: {
        primary: {
          background: "bg-indigo-50",
          icon: "text-indigo-500",
        },
        success: {
          background: "bg-green-50",
          icon: "text-green-500",
        },
        danger: {
          background: "bg-red-50",
          icon: "text-red-500",
        },
        warning: {
          background: "bg-orange-50",
          icon: "text-orange-500",
        },
        default: {
          background: "bg-gray-100",
          icon: "text-gray-500",
        },
      },
    };
  },
};
</script>
