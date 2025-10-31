<template>
  <app-module class="">
    <app-module-header>
      <template #action>
        <app-button
          v-if="$api.has('tag.update')"
          prefix-icon="edit"
          color="default"
          @click="$router.push($route.path + '/edit')"
        >
          {{ $t("edit") }}
        </app-button>
        <app-button
          v-if="$api.has('tag.store')"
          suffix-icon="arrow-right"
          color="primary"
          @click="$router.push('/settings/tag/create')"
          class="ml-2"
        >
          {{ $t("modules.tag.store") }}
        </app-button>
      </template>
    </app-module-header>
    <app-module-body>
      <template #header>
        <app-information class="mb-6" v-model="errors"></app-information>
      </template>
      <app-module-main>
        <app-card>
          <template #header>
            <h2 class="mb-0 text-lg font-bold flex flex-col sm:block">
              <app-icon
                name="tag"
                type="solid"
                class="mr-1"
                :style="`color:${form.color}`"
              ></app-icon>
              {{ form.name }}
              <app-status-badge
                class="ml-2"
                source="tags"
                :owner="form"
                @change="form.is_active = $event"
              ></app-status-badge>
              <span
                class="sm:float-right text-gray-500 dark:text-dark-400 text-sm font-light"
              >
                <app-clipboard :content="form.id">
                  #{{ form.id }}
                </app-clipboard>
              </span>
            </h2>
            <small class="text-gray-500 dark:text-gray-300">
              <app-badge
                class="mr-3"
                type="text"
                :label="form.created_at"
                prefix-icon="calendar"
              >
                <app-text-date
                  type="created"
                  :text="form.created_at"
                ></app-text-date>
              </app-badge>
              <app-badge type="text" prefix-icon="refresh">
                <app-text-date
                  type="updated"
                  :text="form.updated_at"
                ></app-text-date>
              </app-badge>
            </small>
          </template>
          <app-label
            icon="comment-alt"
            :label="$t('view.tag.description')"
            :text="form.description"
          >
            {{ form.description }}
          </app-label>
        </app-card>
      </app-module-main>
    </app-module-body>
  </app-module>
</template>
<script>
import API from "../../../../utils/API";

export default {
  data() {
    return {
      activeTab: "permission",
      errors: null,
      loading: null,
      form: {
        id: null,
        name: "",
        description: "",
        permissions: [],
      },
      permissions: [],
      history: [],
    };
  },
  beforeRouteEnter(to, from, next) {
    API.get("tags/" + to.params.id, {}, (response) => {
      next((wm) => {
        wm.form = response.data.data;
      });
    });
  },
  created() {},
  methods: {},
};
</script>
