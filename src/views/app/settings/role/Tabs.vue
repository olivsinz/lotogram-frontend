<template>
  <div v-if="role">
    <div
      class="flex justify-center mb-5 flex-col space-x-6 md:flex-row px-3 md:px-0"
    >
      <div class="inline-flex flex-col items-center w-auto space-y-2 flex-wrap">
        <h2 class="text-lg font-bold flex-1">
          {{ role.name }}
          <app-status-badge
            class="ml-2"
            source="dashboard/roles"
            :owner="role"
            @change="role.is_active = $event"
          ></app-status-badge>
        </h2>
        <div class="flex-1">
          <small class="block mt-1 text-gray-500 dark:text-dark-400">
            <app-badge
              class="mr-3"
              type="text"
              :label="role.description"
              prefix-icon="messages"
            >
            </app-badge>
            <app-badge
              class="mr-3"
              type="text"
              :label="role.created_at"
              prefix-icon="calendar"
            >
              <app-text-date
                type="created"
                :text="role.created_at"
              ></app-text-date>
            </app-badge>
          </small>
        </div>
      </div>
    </div>
    <div class="flex justify-center mb-6">
      <div
        class="flex rounded-full bg-gray-100 mb-3 text-black p-1 text-sm overflow-x-auto dark:bg-dark-800 dark:text-white"
      >
        <div
          v-for="(tab, index) in tabs"
          :key="index"
          @click="setActive(tab)"
          :class="[
            tab.key == $route.query.tab || (!$route.query.tab && index == 0)
              ? 'bg-white dark:bg-dark-900'
              : '',
            tab.loading ? 'cursor-default' : 'cursor-pointer',
          ]"
          class="relative rounded-full px-4 py-1.5 flex justify-center items-center"
        >
          <div class="flex flex-col">
            <div class="flex !min-w-max items-center">
              <app-icon
                v-if="tab.loading"
                name="spinner"
                class="mr-2 animate-spin"
              ></app-icon>
              <app-icon v-else :name="tab.icon" class="mr-2"></app-icon>
              {{ tab.title }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    role: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {};
  },
  methods: {
    setActive(tab) {
      tab.loading = true;
      setTimeout(() => {
        this.$router.push(tab.path);
      }, 250);
    },
  },
  watch: {
    $route() {
      this.tabs.forEach((tab) => {
        tab.loading = false;
      });
    },
  },
  computed: {
    tabs() {
      return [
        {
          loading: false,
          icon: "key",
          title: this.$t("permissions"),
          key: "permissions",
          path: "/settings/role/" + this.role.id,
        },
        {
          loading: false,
          icon: "user",
          title: this.$t("users"),
          key: "users",
          path: "/settings/role/" + this.role.id + "?tab=users",
        },
      ];
    },
  },
};
</script>
