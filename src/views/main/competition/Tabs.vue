<template>
  <div>
    <div class="flex justify-center mb-6">
      <div
        class="flex rounded-full bg-gray-100 mb-3 text-black p-1 text-sm overflow-x-auto dark:bg-zinc-900 dark:text-white"
      >
        <div
          v-for="(tab, index) in tabs"
          :key="tab.key"
          @click="setActive(tab)"
          :class="[
            tab.key == $route.query.tab || (!$route.query.tab && index == 0)
              ? 'bg-white dark:bg-zinc-950'
              : '',
          ]"
          class="relative cursor-pointer rounded-full px-4 py-1.5 flex justify-center items-center"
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
              <span
                class="h-4 min-w-4 rounded-full px-2 flex ml-1.5 text-xs items-center justify-center bg-orange-500"
                v-if="myTicketCount > 0 && tab.key == 'my-tickets'"
              >
                {{ myTicketCount }} adet
              </span>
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
    competition: {
      type: Object,
      default: () => ({}),
    },
    myTicketCount: {
      default: 0,
      required: false,
    },
  },
  data() {
    return {};
  },
  methods: {
    setActive(tab) {
      setTimeout(() => {
        this.$router.push(tab.path);
      }, 250);
    },
  },
  computed: {
    tabs() {
      return [
        {
          loading: false,
          icon: "ticket",
          title: this.$t("view.competition.my_tickets"),
          key: "my-tickets",
          path: "/competition/" + this.competition.id,
        },
        {
          loading: false,
          icon: "ticket",
          title: this.$t("view.competition.purchased_tickets"),
          key: "all-tickets",
          path: "/competition/" + this.competition.id + "/?tab=all-tickets",
        },
      ];
    },
  },
};
</script>
