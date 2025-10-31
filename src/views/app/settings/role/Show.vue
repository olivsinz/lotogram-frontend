<template>
  <app-module class="">
    <app-module-header>
      <template #action>
        <Timeline
          v-if="form?.id"
          owner-type="role"
          owner-source="dashboard/roles"
          :owner-id="form.id"
        ></Timeline>
        <app-button
          v-if="$api.has('role.update')"
          prefix-icon="edit"
          color="default"
          @click="$router.push($route.path + '/edit')"
        >
          {{ $t("edit") }}
        </app-button>
        <app-button
          v-if="$api.has('role.store')"
          suffix-icon="arrow-right"
          color="primary"
          @click="$router.push('/settings/role/create')"
          class="md:ml-2"
        >
          {{ $t("modules.role.store") }}
        </app-button>
      </template>
    </app-module-header>
    <app-module-body :sticky="true">
      <template #header>
        <Tabs :role="form"></Tabs>
        <app-information class="mb-6" v-model="errors"></app-information>
      </template>
      <app-module-main>
        <template v-if="$route.query.tab == 'users'">
          <app-card v-if="form.id" :title="$t('users')">
            <app-list
              type="grid"
              ref="actions"
              :perPage="3"
              :url="'dashboard/roles/' + form.id + '/users'"
            >
              <template v-slot="scope">
                <UserPreview :id="scope.row.id">
                  <div
                    class="flex bg-gray-100 items-center group mb-2 even:bg-gray-50 rounded-xl p-3"
                  >
                    <div class="w-auto pr-3">
                      <app-avatar :user="scope.row" :size="40"></app-avatar>
                    </div>
                    <div class="flex-1">
                      <div class="flex items-center space-x-2">
                        <span class="text-sm font-medium">
                          {{ scope.row.first_name }}
                          {{ scope.row.last_name }}
                        </span>
                      </div>
                    </div>
                  </div>
                </UserPreview>
              </template>
            </app-list>
          </app-card>
        </template>
        <template v-else>
          <app-card :title="$t('view.role.permissions')">
            <app-selecter
              :owner="form"
              parameter="permission"
              from="permissions"
              to="dashboard/roles"
              ref="selecter"
            ></app-selecter>
          </app-card>
        </template>
      </app-module-main>
    </app-module-body>
  </app-module>
</template>
<script>
import API from "../../../../utils/API";
import Permission from "./../user/Permission";
import Tabs from "./Tabs.vue";
import UserPreview from "@/views/app/settings/user/Preview";
import Timeline from "./../history/Timeline.vue";

export default {
  components: {
    Permission,
    Tabs,
    UserPreview,
    Timeline,
  },
  data() {
    return {
      activeTab: "permissions",
      errors: null,
      loading: null,
      form: {
        id: null,
        name: "",
        description: "",
        permissions: [],
      },
      history: [],
    };
  },
  created() {},
  beforeRouteEnter(to, from, next) {
    API.get("dashboard/roles/" + to.params.id, {}, (response) => {
      next((wm) => {
        wm.form = response.data.data;
      });
    });
  },
  methods: {},
};
</script>
<style>
.el-radio-group label {
  flex: none !important;
}
.el-radio-button:first-child .el-radio-button__inner {
  border-left: 0 !important;
}
.el-radio-button.is-active .el-radio-button__inner {
  @apply bg-white dark:bg-dark-800 dark:text-white;
}
.el-radio-button__inner {
  @apply rounded-xl cursor-pointer border-0 bg-transparent;
}
</style>
