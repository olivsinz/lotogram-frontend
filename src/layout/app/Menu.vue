<!-- This example requires Tailwind CSS v2.0+ -->
<template>
  <!-- <TransitionRoot as="template" :show="sidebarOpen">
    <Dialog
      as="div"
      class="fixed inset-0 flex z-40 lg:hidden"
      @close="sidebarOpen = false"
    >
      <TransitionChild
        as="template"
        enter="transition-opacity ease-linear duration-300"
        enter-from="opacity-0"
        enter-to="opacity-100"
        leave="transition-opacity ease-linear duration-300"
        leave-from="opacity-100"
        leave-to="opacity-0"
      >
        <DialogOverlay class="fixed inset-0 bg-gray-600 bg-opacity-75" />
      </TransitionChild>
      <TransitionChild
        as="template"
        enter="transition ease-in-out duration-300 transform"
        enter-from="-translate-x-full"
        enter-to="translate-x-0"
        leave="transition ease-in-out duration-300 transform"
        leave-from="translate-x-0"
        leave-to="-translate-x-full"
      >
        <div
          class="relative flex-1 flex flex-col sm:max-w-xs w-full bg-white dark:bg-dark-800"
        >
          <TransitionChild
            as="template"
            enter="ease-in-out duration-300"
            enter-from="opacity-0"
            enter-to="opacity-100"
            leave="ease-in-out duration-300"
            leave-from="opacity-100"
            leave-to="opacity-0"
          >
            <div class="absolute top-0 right-2 pt-2 z-10">
              <button
                type="button"
                class="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                @click="sidebarOpen = false"
              >
                <span class="sr-only">{{
                  $t("layout.menu.close_sidebar")
                }}</span>
                <app-icon name="times" class="text-gray-900 text-xl"></app-icon>
              </button>
            </div>
          </TransitionChild>
          <div class="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
            <div class="flex-shrink-0 flex items-center px-4">
              <img class="h-8 w-auto" src="/assets/img/logo.png" alt="Logo" />
            </div>
            <div class="mt-10">
              <el-row>
                <el-col>
                  <el-menu v-for="item in navigation">
                    <template v-if="checkMenu(item)">
                      <el-sub-menu index="1">
                        <template #title>
                          <app-icon
                            class="text-xl pl-2 pr-6 w-5 flex justify-center"
                            :class="{
                              'text-indigo-700 dark:text-white':
                                activeNavigationKey == item.key,
                            }"
                            :name="item.icon"
                            type="duotone"
                          ></app-icon>
                          {{ $t("modules." + item.key) }}
                        </template>
                        <el-menu-item-group
                          v-for="sub in navigation"
                          title="Group One"
                        >
                          <div index="1-1" v-if="item.key == sub.key">
                            <div v-for="menu in sub.children">
                              <router-link
                                v-if="checkChildren(menu)"
                                :to="menu.path"
                                @click="sidebarOpen = !sidebarOpen"
                                exact
                              >
                                <el-menu-item>
                                  <app-icon
                                    class="mr-4 text-lg w-5 flex justify-center"
                                    :class="[
                                      checkActive(menu.path)
                                        ? 'text-indigo-700 dark:text-indigo-300'
                                        : 'text-gray-500 dark:text-gray-300',
                                    ]"
                                    :name="menu.icon"
                                    type="duotone"
                                  ></app-icon>
                                  {{ $t("modules." + menu.key) }}
                                </el-menu-item>
                              </router-link>
                            </div>
                          </div>
                        </el-menu-item-group>
                      </el-sub-menu>
                    </template>
                  </el-menu>
                  <nav aria-label="Sidebar" class="p-2">
                    <div class="space-y-1">
                      <a
                        v-for="item in profileNavigation"
                        :key="item.name"
                        href="#"
                        @click="runProfileNavigationAction(item.action)"
                        :class="[
                          'group flex items-center px-3 py-2 text-sm rounded-lg text-gray-900 dark:text-dark-50 hover:bg-gray-50 hover:text-indigo-700',
                        ]"
                        :aria-current="item.current ? 'page' : undefined"
                      >
                        <app-icon
                          class="text-xl pl-2 pr-6 w-5 flex justify-center"
                          :name="item.icon"
                          type="duotone"
                        ></app-icon>
                        <span class="truncate">
                          {{ item.name }}
                        </span>
                      </a>
                    </div>
                  </nav>
                </el-col>
              </el-row>
            </div>
          </div>
          <div
            class="flex-shrink-0 flex border-t border-gray-200 dark:border-dark-700 p-4"
          >
            <a href="#" class="flex-shrink-0 group block">
              <div class="flex items-center">
                <div class="w-auto inline-flex items-center">
                  <app-avatar
                    :user="currentUser"
                    :size="44"
                    v-if="currentUser.settings.avatar.type === 'text'"
                  ></app-avatar>
                  <app-avatar
                    :user="currentUser"
                    :size="44"
                    v-else
                    :src="
                      '/assets/img/svg/avatars/avatar' +
                      currentUser.settings.avatar.key +
                      '.svg'
                    "
                  ></app-avatar>
                </div>
                <div class="ml-3">
                  <p
                    class="text-base font-medium text-gray-700 dark:text-dark-200 group-hover:text-gray-900 truncate"
                  >
                    {{ currentUser.name }}
                  </p>
                  <span
                    class="text-sm font-medium text-gray-500 dark:text-dark-400 group-hover:text-gray-700 truncate"
                  >
                    {{ currentUser.email }}
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </TransitionChild>
    </Dialog>
  </TransitionRoot> -->

  <div
    id="menu"
    class="hidden lg:flex lg:w-64 fixed top-0 left-0 z-10 bottom-0"
    @mouseleave="analysisActiveMenu()"
  >
    <div class="h-full">
      <div
        class="w-64 h-full transition-all duration-300 px-1 bg-gradient-to-r from-transparent to-zinc-950 pl-6 pt-4"
        :class="[!menuVisible ? '-ml-64 z-0' : 'z-20 ml-0']"
        :style="[!menuVisible ? 'z-index:-1 !important;' : '']"
      >
        <div
          class="flex-1 h-full relative flex flex-col min-h-0 border-gray-100 shadow-rounded"
        >
          <div class="flex-1 flex flex-col mt-3.5 overflow-auto">
            <!-- <div
              ref="myref"
              class="flex-shrink-0 flex mx-3 pt-2 pb-3 border-b border-gray-200 dark:border-dark-700 sticky top-0 bg-gray-100 z-10"
            >
              <el-popover
                :visible="profileNavigationVisible"
                placement="bottom"
                :width="240"
                trigger="click"
              >
                <nav aria-label="Sidebar" class="p-2 dark:bg-dark-700">
                  <div class="space-y-1">
                    <a
                      v-for="item in profileNavigation"
                      :key="item.name"
                      href="#"
                      @click="runProfileNavigationAction(item.action)"
                      :class="[
                        'group flex items-center px-3 py-2 text-sm rounded-lg text-gray-900 dark:text-dark-50 hover:bg-gray-50 dark:hover:bg-dark-900 hover:text-indigo-700',
                      ]"
                      :aria-current="item.current ? 'page' : undefined"
                    >
                      <app-icon
                        class="mr-3"
                        :name="item.icon"
                        type="duotone"
                      ></app-icon>
                      <span class="truncate">
                        {{ item.name }}
                      </span>
                    </a>
                  </div>
                </nav>

                <template #reference>
                  <div
                    class="group hover:ring-gray-200 dark:hover:ring-dark-600 hover:ring-2 dark:hover:ring-2 ring-offset-2 dark:ring-offset-1 cursor-pointer flex-shrink-0 w-full group block dark:bg-dark-800 rounded-lg px-1 py-1"
                    @click="
                      profileNavigationVisible = !profileNavigationVisible
                    "
                  >
                    <div class="flex items-center">
                      <div class="w-auto inline-flex items-center">
                        <app-avatar :user="currentUser" :size="44"></app-avatar>
                      </div>
                      <div class="ml-3 flex-1 truncate mr-2">
                        <h6
                          class="text-sm font-semibold truncate text-gray-900 dark:text-dark-50"
                        >
                          {{ currentUser.name }}
                        </h6>
                        <span
                          class="text-xs mt-0.5 block text-gray-600 dark:text-dark-300 truncate group-hover:text-gray-700 dark:group-hover:text-dark-100"
                        >
                          {{ currentUser.email }}
                        </span>
                      </div>
                      <div class="w-auto">
                        <app-icon
                          class="text-md block -mt-2 mr-1 text-gray-400 dark:text-dark-400"
                          name="sort-down"
                          type="solid"
                        ></app-icon>
                      </div>
                    </div>
                  </div>
                </template>
              </el-popover>
            </div> -->
            <template :key="sub.key" v-for="sub in navigation">
              <nav class="mt-5 h-auto">
                <h1
                  class="text-xs px-2 text-gray-500 dark:text-dark-400 tracking-wider uppercase truncate"
                >
                  {{ $t("modules." + sub.key) }}
                </h1>
                <template v-for="item in sub.children">
                  <router-link
                    v-if="checkChildren(item)"
                    @click="setActiveMenu(sub.key)"
                    :key="item.key"
                    :to="item.path"
                    :class="[
                      checkActive(item.path) ? 'text-white' : 'text-zinc-500',
                    ]"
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
            <!-- <div class="sticky bottom-0 bg-gray-100 w-full">
              <Favorites></Favorites>
            </div> -->
          </div>
        </div>
      </div>
    </div>
  </div>
  <div
    v-if="$route.fullPath != '/admin/settings/chat/channel/' + $route.params.id"
    class="sticky top-0 z-10 lg:hidden pl-1 pt-1 sm:pl-3 sm:pt-3 bg-gray-100 dark:bg-dark-700"
  >
    <button
      type="button"
      class="-ml-0.5 -mt-0.5 h-12 w-12 inline-flex items-center justify-center rounded-md text-gray-500 dark:text-dark-400 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
      @click="sidebarOpen = true"
    >
      <span class="sr-only">{{ $t("layout.menu.open_sidebar") }}</span>
      <app-icon name="bars" class="text-xl"></app-icon>
    </button>
  </div>
  <AdminConsole></AdminConsole>
</template>

<script>
import Emitter from "@/utils/Emitter";
import { mapActions, mapGetters } from "vuex";
import Favorites from "./Favorites.vue";
import { modules } from "@/constans/config";
import AdminConsole from "@/layout/AdminConsole.vue";
import FileManager from "@/components/app/FileManager.vue";
import { AdminMenu } from "@/constans/Menu";

import {
  Dialog,
  DialogOverlay,
  TransitionChild,
  TransitionRoot,
} from "@headlessui/vue";

export default {
  components: {
    Favorites,
    Dialog,
    DialogOverlay,
    TransitionChild,
    TransitionRoot,
    AdminConsole,
    FileManager,
  },
  data() {
    return {
      menuVisible: false,
      searchKey: "",
      activeNavigationKey: "menu.home",
      profileNavigationVisible: false,
      sidebarOpen: false,
      navigation: AdminMenu,
      profileNavigation: [
        {
          name: this.$t("preferences"),
          action: "openPreferences",
          icon: "sliders-v",
          current: false,
        },
        {
          name: this.$t("layout.developerconsole.for_developers"),
          action: "openDeveloperConsole",
          icon: "terminal",
          current: false,
        },
        {
          name: this.$t("layout.developerconsole.telescope"),
          action: "goTelescope",
          icon: "telescope",
          current: false,
          permission: "system.telescope",
        },
        {
          name: this.$t("sign_out"),
          action: "logout",
          icon: "sign-out",
          current: false,
        },
      ],
    };
  },
  created() {
    this.analysisActiveMenu();
  },
  computed: {
    ...mapGetters(["currentUser"]),

    searchModules() {
      let searchModules = [];
      Object.keys(modules).forEach((key) => {
        if (
          modules[key].path != "" &&
          this.$t("modules." + modules[key].key)
            .toLocaleUpperCase("tr-TR")
            .includes(this.searchKey.toLocaleUpperCase("tr-TR")) &&
          this.searchKey != ""
        )
          searchModules.push(modules[key]);
      });
      return searchModules;
    },
  },
  watch: {
    $route: function () {
      this.analysisActiveMenu();
    },
  },
  mounted() {
    let self = this;
    document.addEventListener("click", (e) => {
      if (self.$refs?.myref && self.$refs.myref?.contains(e.target) === false) {
        self.profileNavigationVisible = false;
      }
    });
  },
  methods: {
    ...mapActions(["readNotifications"]),
    goTelescope() {
      window.open(
        "//" +
          window.location.hostname +
          "/telescope?token=" +
          this.currentUser.api_token,
        "_blank"
      );
    },
    analysisActiveMenu() {
      let active = false;
      let reverseMenu = [...this.navigation].reverse();
      reverseMenu.forEach((item) => {
        item.children.forEach((children) => {
          if (
            !this.$route.matched[this.$route.matched.length - 1].meta ||
            !this.$route.matched[this.$route.matched.length - 1].meta.path
          ) {
            this.activeNavigationKey = "menu.home";
          } else if (
            !active &&
            typeof this.$route.matched[
              this.$route.matched.length - 1
            ].meta.path.split(children.path)[1] != "undefined"
          ) {
            active = item.key;
          }
        });
      });
      if (active) this.activeNavigationKey = active;
      else this.activeNavigationKey = "menu.home";
      if (this.$route.meta.fulled) this.menuVisible = false;
      else this.menuVisible = true;
    },
    setActiveMenu(key) {
      this.activeNavigationKey = key;
      this.menuVisible = true;
    },
    checkActive(path) {
      if (this.$route.path.includes(path) && path != "/") return true;
      else if (this.$route.path == "/" && path == "/") return true;
      else return false;
    },
    runProfileNavigationAction(action) {
      this[action]();
    },
    openNotifications() {
      Emitter.emit("openNotifications");
      this.readNotifications();
      this.profileNavigationVisible = false;
    },
    openUpdates() {
      Emitter.emit("openUpdates");
      this.profileNavigationVisible = false;
    },
    openFeedback() {
      Emitter.emit("openPreferences", { activeMenu: "feedback" });
      this.profileNavigationVisible = false;
    },
    openPreferences() {
      Emitter.emit("openPreferences");
      this.profileNavigationVisible = false;
    },
    openSettings() {
      Emitter.emit("openSettings");
      this.profileNavigationVisible = false;
    },
    openDeveloperConsole() {
      Emitter.emit("openDeveloperConsole");
      this.profileNavigationVisible = false;
    },
    logout() {
      Emitter.emit("logout");
      this.profileNavigationVisible = false;
    },
    openSearch() {
      Emitter.emit("openSearch");
      this.profileNavigationVisible = false;
    },
    checkChildren(children) {
      if (!children.hasPermission) return true;
      if (
        this.$api.has(
          typeof children.hasPermission == "string"
            ? children.hasPermission
            : children.key
        )
      ) {
        return true;
      }
    },
    checkMenu(navigation) {
      let check = false;
      navigation.children.forEach((item) => {
        if (!item.hasPermission) check = true;
        if (
          this.$api.has(
            typeof item.hasPermission == "string"
              ? item.hasPermission
              : item.key
          )
        ) {
          check = true;
        }
      });
      return check;
    },
    getFirstMenuPath(navigation) {
      if (navigation.children && navigation.children.length > 0) {
        let children = navigation.children.find(
          (item) =>
            item.hasPermission == false ||
            this.$api.has(
              typeof item.hasPermission == "string"
                ? item.hasPermission
                : item.key
            )
        );
        if (children) {
          return children.path;
        }
      }
      return navigation.path;
    },
  },
};
</script>
<style>
.active-menu::before {
  content: "";
  position: absolute;
  left: -37px;
  border-radius: 6px;
  top: 4px;
  width: 34px;
  height: 40px;
}
.active-menu::before {
  @apply bg-indigo-600;
}
.el-menu {
  --el-menu-hover-bg-color: #e3e8fe !important;
  border: 0 !important;
}

.el-menu-item-group__title {
  display: none !important;
}

.el-sub-menu__title:hover {
  @apply text-indigo-700;
}
</style>
