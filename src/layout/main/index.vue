<template>
  <Loading></Loading>
  <Logout></Logout>
  <template v-if="connected">
    <Connect></Connect>
    <Header></Header>
    <router-view></router-view>
    <Footer></Footer>
  </template>
</template>
<script>
import UserLayoutMixin from "./../../mixins/UserLayout";

import app from "@/main";
import Information from "@/components/app/Information.vue";
import Button from "@/components/form/Button.vue";
import Header from "./Header.vue";
import Footer from "./Footer.vue";
import Module from "./module/Module";
import ModuleHeader from "./module/ModuleHeader";
import ModuleBody from "./module/ModuleBody";
import ModuleSidebar from "./module/ModuleSidebar";
import ModuleMain from "./module/ModuleMain";

app.component("app-button", Button);
app.component("app-information", Information);
app.component("main-module", Module);
app.component("main-module-header", ModuleHeader);
app.component("main-module-body", ModuleBody);
app.component("main-module-main", ModuleMain);
app.component("main-module-sidebar", ModuleSidebar);

export default {
  components: {
    Header,
    Footer,
  },
  created() {},
  beforeUnmount() {},
  mixins: [UserLayoutMixin],
};
</script>
