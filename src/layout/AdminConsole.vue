<template>
  <div
    v-if="
      $api.user() &&
      !$api.inIframe() &&
      currentUser.settings &&
      $api.getEnumByID('user_type', currentUser.type).key == 'admin'
    "
    class="fixed top-0 flex h-screen group items-center -right-8 sm:-right-6 z-20 transition-all duration-300 hover:pr-4 hover:right-0"
  >
    <div
      class="rounded-full p-1 w-12 bg-zinc-900 dark:bg-dark-50 text-white dark:text-black h-12 group-hover:h-auto"
    >
      <ul class="group-hover:block hidden">
        <li>
          <ul>
            <li class="flex flex-col">
              <div
                v-if="$route.path.indexOf('/account') == -1"
                @click="$router.push('/account')"
                class="w-10 h-10 cursor-pointer relative hover:bg-gray-700 dark:hover:bg-dark-200 rounded-full flex items-center justify-center"
              >
                <app-icon name="user"></app-icon>
              </div>
              <div
                v-else
                @click="$router.push('/')"
                class="w-10 h-10 cursor-pointer relative hover:bg-gray-700 dark:hover:bg-dark-200 rounded-full flex items-center justify-center"
              >
                <app-icon name="home"></app-icon>
              </div>
            </li>
          </ul>
        </li>
        <li v-if="$api.hasAgentMode()">
          <ul>
            <li class="flex flex-col">
              <div
                v-if="$route.path != '/admin/settings/agent-mode'"
                @click="$router.push('/admin/settings/agent-mode')"
                class="w-10 h-10 cursor-pointer relative hover:bg-gray-700 dark:hover:bg-dark-200 rounded-full flex items-center justify-center"
              >
                <div
                  class="absolute right-1 top-1 bg-green-500 rounded-full h-2 w-2"
                ></div>
                <app-icon name="user-secret"></app-icon>
              </div>
              <div
                @click="closeAgentMode()"
                class="w-10 h-10 cursor-pointer relative hover:bg-gray-700 dark:hover:bg-dark-200 rounded-full flex items-center justify-center"
              >
                <app-icon name="times"></app-icon>
              </div>
            </li>
          </ul>
        </li>
      </ul>
    </div>
  </div>
</template>
<script>
  import { mapGetters } from 'vuex';
  export default {
    data() {
      return {};
    },
    computed: {
      ...mapGetters(['currentUser']),
    },
    methods: {
      closeAgentMode() {
        this.$router.push('/admin/settings/agent-mode?logout=true');
      },
    },
    watch: {
      localStorage: {
        handler() {
          this.$nextTick(() => {
            this.$forceUpdate();
          });
        },
        deep: true,
      },
    },
  };
</script>
