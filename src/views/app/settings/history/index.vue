<template>
  <app-module>
    <app-module-header></app-module-header>
    <app-module-body>
      <app-module-main>
        <List></List>
      </app-module-main>
    </app-module-body>
  </app-module>
</template>
<script>
import List from "./List.vue";

export default {
  components: {
    List,
  },
  data() {
    return {};
  },
  methods: {},
};
</script>
