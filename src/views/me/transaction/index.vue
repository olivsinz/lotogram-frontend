<template>
  <app-module>
    <app-module-header></app-module-header>
    <app-module-main>
      <app-module-body>
        <List></List>
      </app-module-body>
    </app-module-main>
  </app-module>
</template>
<script>
import module from "./module";
import List from "./List";

export default {
  components: {
    List,
  },
  data() {
    return {};
  },
};
</script>
