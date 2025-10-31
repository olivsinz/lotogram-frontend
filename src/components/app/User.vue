<template>
  <template v-if="url.length == 0 && !loading">
    <app-empty></app-empty>
  </template>
  <div class="app-user p-3" v-for="user in url">
    <router-link :to="'/admin/settings/user/' + user.id">
      <div class="flex items-center">
        <div class="mr-5"><app-avatar :user="user"></app-avatar></div>
        <div>
          <div class="flex items-center">
            <div class="font-medium text-sm text-gray-900 dark:text-dark-50">
              {{ user.name }}
            </div>
            <div class="ml-2">
              <app-badge
                class="ml-1"
                size="xs"
                :label="user.title.name"></app-badge>
            </div>
          </div>
          <div class="flex text-gray-500 dark:text-dark-400">
            <app-badge
              type="text"
              class="mr-3"
              prefix-icon="envelope"
              :label="user.email"></app-badge>
            <app-badge
              type="text"
              class="mr-3"
              prefix-icon="phone"
              :label="user.phone"></app-badge>
          </div>
        </div>
      </div>
    </router-link>
  </div>
</template>
<script>
export default {
  props: {
    url: {
      required: false,
      default: false,
    },
  },
  data() {
    return {};
  },
};
</script>
<style>
.app-user:nth-child(odd) {
  @apply bg-gray-50;
}
.app-user {
  @apply bg-white rounded-xl hover:bg-gray-100 cursor-pointer;
}
</style>
