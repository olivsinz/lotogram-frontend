<template>
  <i :class="classTypePrefix + name"></i>
</template>
<script>
export default {
  props: {
    name: { required: false, default: false },
    type: { required: false, default: "light" },
  },
  data() {
    return {
      prefix: {
        solid: "fa-solid fa-",
        regular: "fa-regular fa-",
        light: "fa-light fa-",
        duotone: "fa-duotone fa-",
        brand: "fa-brands fa-",
      },
    };
  },
  computed: {
    classTypePrefix() {
      return this.prefix[this.type];
    },
  },
  created() {},
};
</script>
