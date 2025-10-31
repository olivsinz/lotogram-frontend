<template>
  <app-module class="">
    <app-module-header> </app-module-header>
    <app-module-body>
      <template #header>
        <app-information class="mb-6" v-model="errors"></app-information>
      </template>
      <app-module-main>
        <app-card>
          <template #header>
            <h2 class="mb-0 text-lg font-bold">
              {{ $t("view.history.action_" + form.action) }}
            </h2>
            <small class="text-gray-500 dark:text-dark-300">
              <app-badge
                class="mr-3"
                type="text"
                :label="form.created_at"
                prefix-icon="calendar">
                <app-text-date
                  type="created"
                  :text="form.created_at"></app-text-date>
              </app-badge>
              <app-badge type="text" prefix-icon="refresh">
                <app-text-date
                  type="updated"
                  :text="form.updated_at"></app-text-date>
              </app-badge>
            </small>
          </template>
          <app-label :label="$t('view.credit_card.user')" :text="form.user">
            <UserPreview :id="form.user.uuid">
              <div class="flex items-center w-auto gap-3">
                <div class="w-auto">
                  <app-avatar :size="36" :user="form.user"></app-avatar>
                </div>
                <div class="flex-1 truncate">
                  <span class="block font-medium text-black dark:text-white">
                    {{ form.user.name }}
                  </span>
                  <small
                    class="-mt-0.5 block font-normal text-gray-500 dark:text-dark-400"
                    v-if="form.user.title">
                    {{ form.user.title }}
                  </small>
                  <small
                    class="-mt-0.5 block font-normal text-gray-500 dark:text-dark-400"
                    v-else>
                    {{ $t("unkonown") }}
                  </small>
                </div>
              </div>
            </UserPreview>
          </app-label>
          <app-label
            icon="globe"
            :label="$t('view.history.ip_address')"
            :text="form.ip_address">
            {{ form.ip_address }}
          </app-label>
          <app-label
            icon="globe"
            :label="$t('view.history.owner_type')"
            :text="form.owner_type">
            {{ form.owner_type }}
          </app-label>
          <app-label
            icon="globe"
            :label="$t('view.history.owner_id')"
            :text="form.owner_id">
            {{ form.owner_id }}
          </app-label>
          <app-label
            class="bg-transparent rounded-lg p-2"
            :label="$t('view.history.payload')"
            :text="form.payload">
            <pre
              class="bg-gray-200 dark:bg-dark-600 overflow-auto sm:w-96 w-72 break-word text-black dark:text-white md:p-5 p-2 rounded-2xl">
              {{ form.payload }}
            </pre>
          </app-label>
        </app-card>
      </app-module-main>
    </app-module-body>
  </app-module>
</template>
<script>
import API from "../../../../utils/API";
import UserPreview from "./../user/Preview.vue";

export default {
  components: {
    UserPreview,
  },
  data() {
    return {
      errors: null,
      loading: null,
      form: {
        id: null,
      },
    };
  },
  beforeRouteEnter(to, from, next) {
    API.get("histories/" + to.params.id, {}, (response) => {
      next((wm) => {
        wm.form = response.data.data;
      });
    });
  },
  created() {},
  methods: {},
};
</script>
