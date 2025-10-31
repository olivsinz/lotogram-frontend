<template>
  <div class="pb-4 pt-1">
    <div v-if="$slots.header"><slot name="header"></slot></div>
    <div>
      <slot></slot>
    </div>
  </div>
</template>
<script>
export default {
  props: {},
  data() {
    return {};
  },
};
</script>