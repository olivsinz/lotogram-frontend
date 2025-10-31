<template>
  <div class="max-w-screen-xl mx-auto p-3">
    <slot></slot>
  </div>
</template>
<script>
import { mapGetters } from "vuex";

export default {
  props: {
    container: { required: false, default: false },
    type: { required: false, default: "none" },
  },
  components: {},
  data() {
    return {
      children: null,
    };
  },
  computed: {
    ...mapGetters(["currentUser", "loading"]),
  },
  created() {
    this.children = this.$children;
  },
  methods: {},
  mounted() {
    setTimeout(() => {
      document.querySelector("[autofocus]")
        ? document.querySelector("[autofocus]").focus()
        : false;
    }, 150);
  },
};
</script>
