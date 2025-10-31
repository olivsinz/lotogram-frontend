<template>
  <div class="md:px-10 px-3 pb-4 pt-1">
    <div
      v-if="$slots.header"
      :class="sticky == true ? 'sticky top-5 sm:top-24 z-10 bg-gray-50' : ''">
      <slot name="header"></slot>
    </div>
    <div class="app-module-body flex xl:flex-row flex-col">
      <slot></slot>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    card: {
      required: false,
      default: false,
    },
    sticky: {
      required: false,
      default: false,
    },
  },
};
</script>
<style>
.app-module-body {
  display: flex;
}
.app-module-main {
  flex: 1;
}
.app-module-sidebar {
  width: 330px;
  margin-left: 35px;
}
</style>
