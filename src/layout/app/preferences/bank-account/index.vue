<template>
  <ReviewList></ReviewList>
</template>
<script>
import PreferencesComponent from "../../../../mixins/PreferencesComponent";
import ReviewList from "./List.vue";

export default {
  components: {
    ReviewList,
  },
  data() {
    return {};
  },
  computed: {},
  methods: {},
  mixins: [PreferencesComponent],
};
</script>
