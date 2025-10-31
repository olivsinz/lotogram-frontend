<template>
  <div class="app-module">
    <div
      :class="[currentUser.settings.ui.container ? 'container 2xl:px-32' : '']">
      <slot></slot>
    </div>
  </div>
</template>
<style>
.app-module {
  display: block;
  position: relative;
}
.app-module-main {
  flex: 1;
  padding-right: 0;
}
.app-module-frame {
  display: flex;
}
.app-module-sidebar {
  width: 320px;
}
</style>
<script>
import { mapGetters } from "vuex";

export default {
  props: {
    container: { required: false, default: false },
    type: { required: false, default: "none" },
  },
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
  watch: {
    $route: function () {
      document.querySelector("html").scrollTop = 0;
    },
  },
  mounted() {
    document.querySelector("[autofocus]")
      ? document.querySelector("[autofocus]").focus()
      : false;
  },
};
</script>
