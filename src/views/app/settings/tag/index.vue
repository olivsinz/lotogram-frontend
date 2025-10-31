<template>
  <app-module>
    <app-module-header>
      <template #action>
        <app-button
          suffix-icon="arrow-right"
          color="primary"
          @click="$router.push('/settings/tag/create')"
          v-if="$api.has('tag.store')"
        >
          {{ $t("modules.tag.store") }}
        </app-button>
      </template>
    </app-module-header>
    <app-module-body>
      <app-module-main>
        <app-table
          modal="tag"
          :selectable="true"
          :downloadable="false"
          :filters="filters"
          endpoint="tags"
          vector="tag"
          :actions="actions"
          primary="name"
        >
          <template v-slot="item">
            <el-table-column :label="$t('view.tag.name')">
              <template v-slot="scope">
                <router-link
                  class="font-medium text-gray-900 dark:text-dark-50"
                  :to="$route.path + '/' + scope.row.id"
                >
                  <div
                    class="inline-flex space-x-2 rounded-full h-6 items-center px-3 bg-white border"
                    :style="`border-color: ${scope.row.color}`"
                  >
                    <div class="w-auto">
                      <app-icon
                        type="duotone"
                        :style="`color: ${scope.row.color}`"
                        name="tag"
                      ></app-icon>
                    </div>
                    <div
                      class="flex-1 text-xs"
                      :style="`color: ${scope.row.color}`"
                    >
                      {{ scope.row.name }}
                    </div>
                  </div>
                </router-link>
                <span class="block text-gray-500 dark:text-dark-400">
                  <app-badge
                    type="text"
                    class="mr-3"
                    prefix-icon="comment-alt"
                    :label="scope.row.description"
                  ></app-badge>
                  <app-badge type="text" prefix-icon="calendar">
                    <app-text-date
                      type="created"
                      :text="scope.row.created_at"
                    ></app-text-date>
                  </app-badge>
                </span>
              </template>
            </el-table-column>
            <el-table-column width="110" align="center" :label="$t('status')">
              <template v-slot="scope">
                <app-status-badge
                  class="ml-2"
                  source="tags"
                  parameter="status"
                  :owner="scope.row"
                  @change="scope.row.status = $event"
                ></app-status-badge>
              </template>
            </el-table-column>
          </template>
        </app-table>
      </app-module-main>
    </app-module-body>
  </app-module>
</template>
<script>
import { tagFilter } from "./../../../../constans/filters";

export default {
  data() {
    return {
      filters: { ...JSON.parse(JSON.stringify(tagFilter)) },
      actions: {},
    };
  },
  methods: {
    handleSelect() {},
  },
};
</script>
