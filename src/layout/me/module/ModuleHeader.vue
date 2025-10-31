<template>
  <div id="meheader" class="md:py-7 pt-0 bg-white dark:bg-transparent">
    <div>
      <div
        class="flex sm:flex-row flex-col md:items-center sm:justify-between md:space-x-5 md:h-10"
      >
        <div class="flex -ml-2 space-x-5 items-center">
          <div
            class="flex-1 md:w-auto app-title-overflow whitespace-nowrap md:overflow-hidden overflow-scroll py-1 md:pb-0"
          >
            <!---->
            <h1
              class="text-2xl font-light cursor-pointer text-gray-900 dark:text-dark-50 flex items-center"
            >
              <div
                :class="[
                  navigationVisible
                    ? 'max-w-lg opacity-100 pr-2'
                    : 'overflow-hidden inline-block max-w-0 opacity-0',
                ]"
                class="transition-all duration-500 ease-out text-gray-400 dark:text-dark-500 font-thin"
              >
                <nav class="flex items-center whitespace-nowrap">
                  <template v-for="(module, key) in modules">
                    <span
                      v-if="
                        key != modules.length - 1 && key != 0 && module.meta.key
                      "
                    >
                      <router-link
                        :to="key == 0 ? '/account' : module.path"
                        class="hover:text-gray-900 dark:hover:text-white rounded-xl px-2"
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
              <div class="mr-4 bg-white dark:bg-transparent">
                <app-icon
                  type="duotone"
                  class="text-2xl text-gray-700"
                  :name="$route.meta.icon"
                ></app-icon>
              </div>
              <div class="flex-1 bg-white dark:bg-transparent font-bold">
                {{ $t("modules." + $route.meta.key) }}
              </div>
            </h1>
          </div>
        </div>
        <div
          class="md:mt-6 my-3 flex pt-0 flex-col-reverse justify-stretch space-y-4 space-y-reverse sm:flex-row-reverse sm:justify-end sm:space-x-reverse sm:space-y-0 sm:space-x-3 md:flex-row md:space-x-3"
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
      navigationVisible: true,
      sticky: false,
      modules: [],
    };
  },
  created() {
    window.addEventListener("scroll", this.handleScroll);
    this.analysis();
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.handleScroll);
  },
  computed: {
    ...mapGetters(["currentUser"]),
  },
  methods: {
    handleScroll(event) {
      if (window.scrollY > 1 && !this.sticky) this.sticky = true;
      if (window.scrollY < 2 && this.sticky) this.sticky = false;
    },
    analysis: function () {
      this.modules = [];
      this.module = this.$route.meta.title;
      const parts = this.$route.path.split("/");

      let url = "";

      parts.forEach((item, key) => {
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
    $route(to, from) {
      this.analysis();
    },
  },
};
</script>
