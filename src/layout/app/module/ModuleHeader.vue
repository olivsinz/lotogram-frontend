<template>
  <div
    class="py-7 md:pr-10 md:pl-11 px-3 mx-10 rounded-b-xl"
    :class="[
      currentUser.settings.ui.stickyHeader
        ? 'sticky top-0 bg-gray-50 dark:bg-dark-950 z-10'
        : 'sticky top-0 bg-gray-50 dark:bg-dark-950 z-10',
    ]"
  >
    <div :class="[currentUser.settings.ui.container ? 'container' : '']">
      <div
        class="flex items-start sm:items-center justify-between space-x-s sm:pace-x-5 space-y-3 sm:space-y-0 flex-col sm:flex-row"
      >
        <div class="flex space-x-5 items-center">
          <div class="flex-1">
            <!---->
            <h1
              @mouseenter="showNavigation()"
              @mouseleave="hideNavigation()"
              class="text-xl font-bold cursor-pointer text-gray-900 dark:text-dark-50 flex items-end"
            >
              <div
                :class="[
                  navigationVisible
                    ? 'max-w-lg opacity-100 pr-2'
                    : 'overflow-hidden inline-block max-w-0 opacity-0',
                ]"
                class="transition-all duration-500 ease-out text-gray-400 dark:text-dark-500 font-thin"
              >
                <nav class="flex items-center whitespace-nowrap md:h-10 h-auto">
                  <template v-for="(module, key) in modules">
                    <span
                      v-if="key != modules.length - 1 && module.meta.key"
                      :key="key"
                    >
                      <router-link
                        :to="key == 0 ? '/' : module.path"
                        class="hover:text-gray-900 rounded-xl px-2"
                      >
                        <span v-if="key == 0">
                          {{ $t("modules.menu.dashboard") }}
                        </span>
                        <span v-else>
                          {{ $t("modules." + module.meta.key) }}
                        </span>
                      </router-link>
                      <app-icon
                        v-if="modules.length - 1 != key"
                        class="mx-1.5 text-sm"
                        name="chevron-right"
                      ></app-icon>
                    </span>
                  </template>
                </nav>
              </div>
              <div class="mr-4 bg-gray-50 dark:bg-transparent">
                <app-icon
                  class="text-2xl text-gray-800 dark:text-dark-100"
                  type="duotone"
                  :name="$route.meta.icon"
                ></app-icon>
              </div>

              <div class="flex-1 bg-gray-50 dark:bg-transparent">
                {{ $t("modules." + $route.meta.key) }}
              </div>
            </h1>
          </div>
        </div>
        <div
          class="flex w-full sm:w-auto pt-0 flex-col-reverse justify-stretch space-y-4 space-y-reverse sm:flex-row sm:justify-end sm:space-x-reverse sm:!space-x-3 sm:space-y-0 md:flex-row"
        >
          <slot name="action"></slot>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      navigationVisible: false,
      navigationTimeout: null,
      sticky: false,
      modules: [],
    };
  },
  created() {
    this.navigationVisible =
      !this.currentUser.settings.ui.breadcrumbShowOnHover;
    window.addEventListener("scroll", this.handleScroll);
    this.analysis();
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.handleScroll);
  },
  computed: {
    ...mapGetters(["currentUser"]),
    isActionType() {
      return (
        this.$route.meta.key.includes("_create") ||
        this.$route.meta.key.includes("_edit")
      );
    },
    typeIcon() {
      if (this.$route.meta.key.includes("_create")) return "add-circle-outline";
      else if (this.$route.meta.key.includes("_edit")) return "create-outline";
      else return false;
    },
  },
  methods: {
    showNavigation() {
      if (this.currentUser.settings.ui.breadcrumbShowOnHover) {
        let self = this;
        this.navigationTimeout = setTimeout(() => {
          self.navigationVisible = true;
        }, 250);
      }
    },
    hideNavigation() {
      if (this.currentUser.settings.ui.breadcrumbShowOnHover) {
        let self = this;
        clearTimeout(this.navigationTimeout);
        setTimeout(() => {
          self.navigationVisible = false;
        }, 250);
      }
    },
    handleScroll() {
      if (window.scrollY > 1 && !this.sticky) this.sticky = true;
      if (window.scrollY < 2 && this.sticky) this.sticky = false;
    },
    analysis: function () {
      this.modules = [];
      this.module = this.$route.meta.title;
      const parts = this.$route.path.split("/");

      let url = "";

      parts.forEach((item) => {
        /*if (key < 0) return;*/
        if (item === "") return;
        url = url + "/" + item;
        let module = this.$router.resolve({
          path: url,
        });
        this.modules.push(module);
      });
    },
  },
  watch: {
    $route() {
      this.analysis();
    },
  },
};
</script>
