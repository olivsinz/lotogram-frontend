<template>
  <h2>Wallet</h2>
</template>
<script>
import { mapGetters } from "vuex";
export default {
  computed: {
    ...mapGetters(["currentUser"]),
  },
  data() {
    return {};
  },
};
</script>
