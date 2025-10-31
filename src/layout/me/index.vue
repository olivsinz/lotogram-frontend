<template>
  <Loading></Loading>
  <Logout></Logout>
  <template v-if="connected">
    <Connect></Connect>
    <Notifications></Notifications>
    <Header></Header>
    <div class="max-w-[912px] mx-auto">
      <div class="flex space-x-0 md:space-x-10 px-5 pt-5 md:p-0">
        <div
          class="w-64 hidden md:flex min-h-screen pt-8 bg-gradient-to-r from-transparent to-zinc-950 transition-all duration-1000"
        >
          <Menu></Menu>
        </div>
        <div class="flex-1 md:pt-8 pt-0">
          <router-view></router-view>
        </div>
      </div>
    </div>
  </template>
</template>
<script>
import UserLayoutMixin from "./../../mixins/UserLayout";

import Menu from "./Menu";
import Header from "./../main/Header";
import Footer from "./../main/Footer";

import Information from "@/components/app/Information.vue";
import Module from "./module/Module";
import ModuleHeader from "./module/ModuleHeader";
import ModuleBody from "./module/ModuleBody";
import ModuleSidebar from "./module/ModuleSidebar";
import ModuleMain from "./module/ModuleMain";
import ModuleFooter from "./module/ModuleFooter";
import Button from "./components/Button";

import app from "./../../main";
import Emitter from "@/utils/Emitter";

app.component("app-module", Module);
app.component("app-module-header", ModuleHeader);
app.component("app-module-body", ModuleBody);
app.component("app-module-main", ModuleMain);
app.component("app-module-sidebar", ModuleSidebar);
app.component("app-module-footer", ModuleFooter);
app.component("app-button", Button);
app.component("app-information", Information);

export default {
  mixins: [UserLayoutMixin],
  components: {
    Menu,
    Header,
    Footer,
  },
  created() {
    // Listens
    Emitter.on("openPreferences", (tab) => {
      this.$router.push("/account/me");
    });
  },
  beforeUnmount() {
    Emitter.off("openPreferences");
  },
  watch: {
    "$route.path": {
      handler() {
        window.scrollTo(0, 0);
      },
    },
  },
};
</script>