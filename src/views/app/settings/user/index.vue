<template>
  <app-module>
    <app-module-header>
      <template #action>
        <app-button
          suffix-icon="arrow-right"
          color="primary"
          @click="$router.push('/settings/user/create')"
          v-if="$api.has('user.store')"
        >
          {{ $t("modules.user.store") }}
        </app-button>
      </template>
    </app-module-header>
    <app-module-body>
      <app-module-main>
        <app-table
          modal="user"
          :selectable="true"
          :downloadable="false"
          :filters="filters"
          endpoint="dashboard/users"
          vector="users"
          :actions="actions"
          primary="name"
        >
          <template v-slot="item">
            <el-table-column width="65px">
              <template v-slot="scope">
                <div class="flex items-center">
                  <app-avatar :user="scope.row"></app-avatar>
                </div>
              </template>
            </el-table-column>
            <el-table-column :label="$t('view.user.name')">
              <template v-slot="scope">
                <router-link
                  class="font-medium text-md text-gray-900 dark:text-dark-50"
                  :to="$route.path + '/' + scope.row.id"
                >
                  {{ scope.row.first_name }} {{ scope.row.last_name }}
                </router-link>
                <span
                  class="md:block flex flex-col text-gray-500 dark:text-dark-400"
                >
                  <app-badge
                    type="text"
                    class="mr-3"
                    prefix-icon="envelope"
                    :label="scope.row.email"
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
                  source="users"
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
import { userFilter } from "../../../../constans/filters";

export default {
  data() {
    return {
      filters: { ...JSON.parse(JSON.stringify(userFilter)) },
      actions: {
        block: {
          method: "put",
          endpoint: "/:id",
          parameters: {
            is_active: false,
          },
          name: this.$t("block"),
          confirmTitle: this.$t("view.user.block_confirm_title"),
          confirmText: this.$t("view.user.block_confirm_description"),
          description: "",
          icon: "ban",
        },
        unblock: {
          method: "put",
          endpoint: "/:id",
          parameters: {
            is_active: true,
          },
          name: this.$t("unblock"),
          confirmTitle: this.$t("view.user.block_remove_title"),
          confirmText: this.$t("view.user.block_remove_description"),
          description: "",
          icon: "ban",
        },
      },
    };
  },
  methods: {
    handleSelect() {},
  },
};
</script>
