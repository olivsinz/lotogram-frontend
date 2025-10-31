<template>
  <div
    class="app-card bg-opacity-90 backdrop-blur-lg"
    :class="{
      'border border-zinc-100 dark:border-zinc-700': border,
      'mb-8': !removeMargin,
      'hide-description': showDescriptions,
      'bg-zinc-100 border-1 border-white dark:bg-zinc-900':
        background == 'light',
      'bg-zinc-50 border-1 border-white dark:bg-zinc-950': background == 'soft',
      'bg-black shadow-radial dark:border-dark-800': background == 'white',
      'overflow-hidden': true,
      'rounded-2xl': rounded == true,
    }"
  >
    <div
      v-if="title"
      :class="removePadding ? '' : 'md:px-6 px-3 pt-6 '"
      class="text-left text-sm text-gray-600 dark:text-dark-300 uppercase tracking-wider"
    >
      {{ title }}
    </div>
    <template v-else>
      <div v-if="$slots['header']" class="md:px-6 px-3 pt-5 dark:text-white">
        <slot name="header"></slot>
      </div>
    </template>
    <div
      :class="[
        removeBodyPadding || removePadding ? 'p-0' : 'md:px-6 px-3 py-6',
        title && !removePadding ? 'px-6 pt-3 pb-4' : '',
      ]"
    >
      <slot></slot>
      <div
        v-if="(collapse && $slots.more) || !$slots.more"
        class="app-body-show-more pb-4"
      >
        <slot name="more" :class="{ active: collapse }"></slot>
      </div>
    </div>
    <div
      class="bg-gray-100 dark:bg-dark-600 text-xs text-center text-gray-700 dark:text-dark-200 hover:text-black cursor-pointer"
      v-if="$slots.more"
    >
      <div class="px-2 pb-4 pt-3" @click="collapse = false" v-if="collapse">
        {{ $t("component.card.details_hide") }}
        <app-icon class="ml-1" name="chevron-up"></app-icon>
      </div>
      <div class="px-2 pb-4 pt-3" @click="collapse = true" v-else>
        {{ $t("component.card.details_show") }}
        <app-icon class="ml-1" name="chevron-down"></app-icon>
      </div>
    </div>
  </div>
</template>
<script>
import CardMixin from "@/mixins/Card";

export default {
  mixins: [CardMixin],
};
</script>
<style>
.shadow-radial {
  box-shadow: 0 5px 20px -13px rgb(0 0 170 / 5%);
}
.shadow-radial-xl {
  box-shadow: 0 10px 30px -5px rgb(0 0 50 / 8%);
}
.app-card .el-divider {
  @apply mb-7 mt-9 -mx-7 border-gray-200;
}
.app-card .el-divider > div {
  @apply font-normal tracking-wider uppercase text-gray-600 dark:text-dark-300;
}
.app-card .el-divider > div.is-left {
  @apply -ml-3;
}
</style>
