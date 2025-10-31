<template>
  <app-module>
    <app-module-header>
      <template #action>
        <app-button
          suffix-icon="arrow-right"
          color="primary"
          @click="$router.push('/settings/role/create')"
          v-if="$api.has('role.store')"
        >
          {{ $t("modules.role.store") }}
        </app-button>
      </template>
    </app-module-header>
    <app-module-body>
      <app-module-main>
        <app-table
          modal="role"
          :selectable="true"
          :downloadable="false"
          :filters="filters"
          endpoint="dashboard/roles"
          vector="role"
          :actions="actions"
          primary="name"
        >
          <template v-slot="item">
            <el-table-column :label="$t('view.role.name')">
              <template v-slot="scope">
                <router-link
                  class="font-medium text-gray-900 dark:text-dark-50"
                  :to="$route.path + '/' + scope.row.id"
                  >{{ scope.row.name }}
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
                  source="dashboard/roles"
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
    <router-view></router-view>
  </app-module>
</template>
<script>
import { roleFilter } from "./../../../../constans/filters";

export default {
  data() {
    return {
      filters: { ...JSON.parse(JSON.stringify(roleFilter)) },
      actions: {},
    };
  },
  methods: {
    handleSelect() {},
  },
};
</script>
