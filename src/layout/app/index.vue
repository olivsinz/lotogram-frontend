<template>
  <Loading></Loading>
  <Logout></Logout>
  <div
    v-if="connected"
    class="h-full transition-all duration-300"
    :class="[show ? 'opacity-100' : 'opacity-0 transform-gpu']"
  >
    <Preferences></Preferences>
    <Settings></Settings>
    <Search></Search>
    <Connect></Connect>
    <Notifications></Notifications>
    <DeveloperConsole></DeveloperConsole>
    <div class="h-full">
      <div class="flex space-x-0 md:space-x-0 px-5 md:p-0">
        <div
          class="w-64 hidden md:flex min-h-screen bg-gradient-to-r from-transparent to-zinc-950 transition-all duration-1000"
        >
          <Menu></Menu>
        </div>
        <div class="flex-1">
          <router-view></router-view>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import UserLayoutMixin from "./../../mixins/UserLayout";

import Menu from "./Menu";
import Header from "./Header";
import Preferences from "./Preferences";
import Settings from "./Settings";
import Search from "./Search";
import Module from "./module/Module";
import ModuleHeader from "./module/ModuleHeader";
import ModuleBody from "./module/ModuleBody";
import ModuleSidebar from "./module/ModuleSidebar";
import ModuleMain from "./module/ModuleMain";
import Button from "./components/Button";
import Information from "./components/Information";

import app from "./../../main";

app.component("app-module", Module);
app.component("app-module-header", ModuleHeader);
app.component("app-module-body", ModuleBody);
app.component("app-module-main", ModuleMain);
app.component("app-module-sidebar", ModuleSidebar);
app.component("app-button", Button);
app.component("app-information", Information);

export default {
  mixins: [UserLayoutMixin],
  components: {
    Menu,
    Header,
    Preferences,
    Settings,
    Search,
  },
  methods: {},
  watch: {},
};
</script>