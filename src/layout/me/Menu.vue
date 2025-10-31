<!-- This example requires Tailwind CSS v2.0+ -->
<template>
  <div class="pt-3 w-full">
    <template :key="sub.key" v-for="sub in navigation">
      <nav class="mt-5 h-auto">
        <h1
          class="text-xs px-2 text-gray-500 dark:text-dark-400 tracking-wider uppercase truncate"
        >
          {{ $t("modules." + sub.key) }}
        </h1>
        <template v-for="item in sub.children">
          <router-link
            v-if="!item.action"
            :key="item.key"
            :to="item.path"
            :class="[checkActive(item.path) ? 'text-white' : 'text-zinc-500']"
            class="group transition-all border-l-2 border-transparent font-normal duration-500 flex items-center pl-3 py-2 text-sm"
            exact
          >
            <app-icon
              class="w-9 transation-all duration-500"
              :class="
                checkActive(item.path)
                  ? 'text-indigo-500 text-xl'
                  : 'text-zinc-500 text-lg'
              "
              :name="item.icon"
              :type="checkActive(item.path) ? 'duotone' : 'light'"
            ></app-icon>
            <span class="flex-1">
              {{ $t("modules." + item.key) }}
            </span>
            <div
              :class="checkActive(item.path) ? 'h-7 w-1.5' : 'h-0 w-0'"
              class="rounded-l-full bg-indigo-500 transition-all duration-500"
            ></div>
          </router-link>
        </template>
      </nav>
    </template>
  </div>
</template>
<script>
import { mapGetters } from "vuex";
import { modules } from "../../constans/config";
import Emitter from "../../utils/Emitter";
import { UserMenu } from "@/constans/Menu";

export default {
  components: {},
  data() {
    return {
      selectedUser: null,
      searchKey: "",
      searchVisible: false,
      activeNavigationKey: "menu.home",
      profileNavigationVisible: false,
      sidebarOpen: false,
      navigation: UserMenu,
    };
  },
  created() {
    // Other
    let key = false;
    let reverseMenu = [...this.navigation].reverse();
    key = reverseMenu.findIndex((item) => {
      return this.$route.path.includes(item.path);
    });
    if (key !== -1) {
      this.activeNavigationKey = reverseMenu[key].key;
    }
  },
  computed: {
    ...mapGetters(["currentUser"]),
  },
  watch: {
    "$route.path": function () {
      window.scrollTo(0, 0);
    },
  },
  methods: {
    runAction(path) {
      this[path]();
    },
    logout() {
      Emitter.emit("logout");
    },
    checkActive(path) {
      if (
        ((this.$route.path == "" || this.$route.path == "/") && path == "") ||
        path == "/"
      )
        return true;
      else if (this.$route.path.includes(path)) return true;
      else return false;
    },
  },
};
</script>
<style></style>
