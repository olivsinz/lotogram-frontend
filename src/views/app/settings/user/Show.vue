<template>
  <app-module>
    <app-module-header>
      <template #action>
        <Timeline
          v-if="form?.id"
          owner-type="user"
          owner-source="users"
          :owner-id="form.id"
        ></Timeline>
        <app-button
          v-if="$api.has('user.update')"
          prefix-icon="edit"
          color="default"
          @click="$router.push($route.path + '/edit')"
        >
          {{ $t("edit") }}
        </app-button>
        <app-button
          v-if="$api.has('user.store')"
          suffix-icon="arrow-right"
          color="primary"
          @click="$router.push('/settings/user/create')"
          class="md:ml-2"
        >
          {{ $t("modules.user.store") }}
        </app-button>
      </template>
    </app-module-header>
    <app-module-body>
      <template #header>
        <app-information class="mb-6" v-model="errors"></app-information>
      </template>
      <app-module-main>
        <app-card class="relative" :remove-body-padding="true">
          <div
            class="border-b border-gray-100 dark:border-dark-700 py-5 md:px-6 px-3"
          >
            <div class="flex gap-6 items-center sm:flex-row flex-col">
              <div class="w-auto">
                <div class="relative">
                  <app-avatar :size="72" :user="form"></app-avatar>
                  <div
                    v-if="!form.is_active"
                    class="absolute bottom-1 right-1 bg-white dark:bg-dark-900 rounded-full flex items-center justify-center h-5 w-5"
                  >
                    <app-icon
                      name="ban"
                      type="solid"
                      class="text-red-500"
                    ></app-icon>
                  </div>
                </div>
              </div>
              <div class="flex-1 text-center sm:text-left">
                <h2 class="mb-0 text-lg font-bold">
                  {{ form.first_name }} {{ form.last_name }}
                  <app-status-badge
                    class="ml-2"
                    source="users"
                    :owner="form"
                    @change="form.is_active = $event"
                  ></app-status-badge>
                  <div class="float-right">
                    <div class="flex mt-3 gap-3 flex-wrap">
                      <app-button
                        color="default"
                        prefix-icon="key"
                        @click="passwordResetModalVisible = true"
                      >
                        {{ $t("change_password") }}
                      </app-button>
                      <a :href="'mailto:' + form.email">
                        <app-button
                          color="default"
                          class="md:text-xs text-base"
                          prefix-icon="at"
                        >
                          <span class="md:block hidden">{{
                            $t("send_email")
                          }}</span>
                        </app-button>
                      </a>
                      <el-dropdown @command="handleCommand">
                        <app-button color="default">
                          <app-icon name="ellipsis-vertical"></app-icon>
                        </app-button>
                        <template #dropdown>
                          <el-dropdown-menu>
                            <template v-if="form.is_active">
                              <el-dropdown-item command="set-passive">
                                <app-icon name="ban"></app-icon>
                                {{ $t("block") }}
                              </el-dropdown-item>
                            </template>
                            <template v-else>
                              <el-dropdown-item command="set-active">
                                <app-icon name="ban"></app-icon>
                                {{ $t("unblock") }}
                              </el-dropdown-item>
                            </template>
                          </el-dropdown-menu>
                        </template>
                      </el-dropdown>
                    </div>
                  </div>
                </h2>
                <small class="block mt-2 text-gray-500 dark:text-dark-400">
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
              </div>
            </div>
          </div>
          <div class="flex justify-center pt-5 border-b border-gray-100">
            <div
              class="flex rounded-full bg-gray-100 mb-3 text-black dark:text-white p-1 text-sm"
            >
              <div
                @click="activeTab = tab.key"
                v-for="tab in tabs"
                :class="tab.key == activeTab ? 'bg-white' : ''"
                class="cursor-pointer relative rounded-full px-4 py-1.5 flex justify-center items-center"
              >
                <div class="flex flex-col">
                  <div class="">
                    <app-icon :name="tab.icon" class="mr-2"></app-icon>
                    {{ tab.title }}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <template v-if="activeTab == 'history'">
            <div class="p-5">
              <UserActionList
                :url="`users/${form.id}/activities`"
                :filters="userActionFilter"
              ></UserActionList>
            </div>
          </template>

          <template v-if="activeTab == 'permissions'">
            <div class="p-5">
              <app-label :label="$t('view.user.role')" :text="true">
                <app-selecter
                  :owner="form"
                  parameter="role"
                  from="dashboard/roles"
                  to="users"
                  ref="selecter"
                ></app-selecter>
              </app-label>
              <app-label :label="$t('view.user.permission')" :text="true">
                <app-selecter
                  :owner="form"
                  parameter="permission"
                  from="permissions"
                  to="users"
                  ref="selecter"
                ></app-selecter>
              </app-label>
            </div>
          </template>
          <template v-else-if="activeTab == 'ip-addresses'">
            <div class="p-5">
              <IpAddresses v-if="form.id" v-model="form"></IpAddresses>
            </div>
          </template>
          <template v-else-if="activeTab == 'details'">
            <div class="md:p-6 p-3">
              <app-label
                icon="user-cowboy"
                :label="$t('view.user.title')"
                :text="form.title"
              >
                <span class="inline-block w-36 md:w-auto truncate">{{
                  form.title.name
                }}</span>
              </app-label>
              <app-label :label="$t('tags')" :text="true">
                <app-selecter
                  :preview-component="TagPreview"
                  :owner="form"
                  parameter="tag"
                  from="tags"
                  to="users"
                  ref="selecter"
                ></app-selecter>
              </app-label>
              <app-label
                icon="envelope"
                :label="$t('view.user.email')"
                :text="form.email"
              >
                <span class="inline-block w-36 md:w-auto truncate">{{
                  form.email
                }}</span>
                <el-popover placement="bottom" trigger="hover" width="320px">
                  <template #reference>
                    <app-badge
                      class="ml-2"
                      size="small"
                      :color="form.email_verified_at ? 'success' : 'warning'"
                      :label="
                        form.email_verified_at
                          ? $t('view.user.verified')
                          : $t('view.user.not_verified')
                      "
                      prefix-icon="badge-check"
                    ></app-badge>
                  </template>
                  <div class="p-5 text-center">
                    <template v-if="form.email_verified_at">
                      <h6
                        class="font-bold mb-2 text-md text-gray-900 dark:text-dark-50"
                      >
                        {{ $t("view.user.email_verification_title") }}
                      </h6>
                      <span class="text-xs mb-4 block">
                        {{ $t("view.user.email_verification_text") }}
                      </span>
                      <app-button
                        color="warning"
                        type="light"
                        prefix-icon="sync-alt"
                        @click="updateEmailVerification(false)"
                      >
                        {{ $t("view.user.email_verification_button") }}
                      </app-button>
                    </template>
                    <template v-else>
                      <h6
                        class="font-bold mb-2 text-md text-gray-900 dark:text-dark-50"
                      >
                        {{ $t("view.user.email_not_verification_title") }}
                      </h6>
                      <span class="text-xs mb-4 block">
                        {{ $t("view.user.email_not_verification_text") }}
                      </span>
                      <app-button
                        color="primary"
                        type="light"
                        prefix-icon="badge-check"
                        @click="updateEmailVerification(true)"
                      >
                        {{ $t("view.user.email_not_verification_button") }}
                      </app-button>
                    </template>
                  </div>
                </el-popover>
              </app-label>
              <app-label
                icon="fingerprint"
                :label="$t('view.user.has_tfa')"
                :text="true"
              >
                <el-popover placement="bottom" trigger="hover" width="320px">
                  <template #reference>
                    <app-badge
                      class="ml-2"
                      size="small"
                      :color="form.has_tfa ? 'success' : 'warning'"
                      :label="
                        form.has_tfa
                          ? $t('view.user.has_tfa_true')
                          : $t('view.user.has_tfa_false')
                      "
                      prefix-icon="badge-check"
                    ></app-badge>
                  </template>
                  <div class="p-5 text-center">
                    <template v-if="form.has_tfa">
                      <h6
                        class="font-bold mb-2 text-md text-gray-900 dark:text-dark-50"
                      >
                        {{ $t("view.user.disabe_tfa_title") }}
                      </h6>
                      <span class="text-xs mb-4 block">
                        {{ $t("view.user.disabe_tfa_text") }}
                      </span>
                      <app-button
                        color="warning"
                        type="light"
                        prefix-icon="sync-alt"
                        @click="updateHasTfa(false)"
                      >
                        {{ $t("view.user.disabe_tfa_button") }}
                      </app-button>
                    </template>
                    <template v-else>
                      <h6
                        class="font-bold mb-2 text-md text-gray-900 dark:text-dark-50"
                      >
                        {{ $t("view.user.tfa_not_activeted_title") }}
                      </h6>
                      <span class="text-xs mb-4 block">
                        {{ $t("view.user.tfa_not_activeted_text") }}
                      </span>
                    </template>
                  </div>
                </el-popover>
              </app-label>
            </div>
          </template>
        </app-card>

        <Modal size="small" v-model="passwordResetModalVisible">
          <template #header>
            <div class="p-5">
              <app-title icon="key">{{ $t("change_password") }}</app-title>
            </div>
          </template>

          <div class="p-5">
            <app-form-row :label="$t('view.user.new_password')">
              <app-form-password-input
                @generate="handleChangePassword"
                v-model="form.password"
              ></app-form-password-input>
            </app-form-row>
            <app-form-row :label="$t('view.user.new_password_confirm')">
              <el-input
                v-model="form.password_repeat"
                type="password"
                maxlength="16"
                show-password
              ></el-input>
            </app-form-row>
          </div>
          <template #footer>
            <div class="flex p-5 flex-col space-y-3">
              <app-form-row
                :label="$t('view.user.password_change_required')"
                :description="
                  $t('view.user.password_change_required_description')
                "
              >
                <el-switch v-model="form.password_change_required"></el-switch>
              </app-form-row>
              <app-button
                :fulled="true"
                size="lg"
                color="primary"
                @click="changePassword"
                :disabled="!form.password_repeat || !form.password"
              >
                {{ $t("change") }}</app-button
              >
            </div>
            <app-information v-model="changePasswordErrors"></app-information>
          </template>
        </Modal>
      </app-module-main>
    </app-module-body>
  </app-module>
</template>
<script>
import moment from "moment";
import API from "../../../../utils/API";
import Modal from "./../../../../components/app/Modal.vue";
import { modules } from "./../../../../constans/config";
import Emitter from "../../../../utils/Emitter";
import { mapGetters } from "vuex";
import Permission from "./Permission";
import IpAddresses from "./IpAddresses";
import UserActionList from "@/views/app/settings/history/List.vue";
import Timeline from "@/views/app/settings/history/Timeline.vue";
import TagPreview from "@/views/app/settings/tag/Preview.vue";
import { userActionFilter } from "@/constans/filters";

export default {
  components: {
    Modal,
    Permission,
    IpAddresses,
    UserActionList,
    Timeline,
  },
  emits: {},
  data() {
    return {
      TagPreview,
      activeTab: "details",
      errors: [],
      changePasswordErrors: [],
      passwordResetModalVisible: false,
      roleErrors: [],
      permissionErrors: [],
      form: {
        id: null,
        is_active: false,
        name: "",
        surname: "",
        permissions: [],
        password: "",
        password_repeat: "",
        password_change_required: false,
        email_verified_at: null,
        phone_verified_at: null,
        settings: {},
      },
      history: [],
    };
  },
  computed: {
    ...mapGetters(["currentUser"]),
    modules: () => {
      return modules;
    },
    userActionFilter() {
      return { ...userActionFilter };
    },
    tabs() {
      return [
        {
          icon: "user",
          title: this.$t("details"),
          key: "details",
        },
        {
          icon: "key",
          title: this.$t("view.user.roles_permissions_card_title"),
          key: "permissions",
        },
        {
          icon: "globe",
          title: this.$t("ip_addresses"),
          key: "ip-addresses",
        },
        {
          icon: "list",
          title: this.$t("view.user.history_card_title"),
          key: "history",
        },
      ];
    },
  },
  beforeRouteEnter(to, from, next) {
    API.get("users/" + to.params.id, {}, (response) => {
      next((wm) => {
        wm.form = response.data.data;
        wm.form.permissions = [];
      });
    });
  },
  created() {
    this.getPermissions();
    this.getRoles();
  },
  methods: {
    handleChangePassword(value) {
      this.form.password_repeat = value;
    },
    getRoles() {
      this.$api.get(
        "dashboard/users/" + this.$route.params.id + "/roles?shortly",
        {},
        (response) => {
          this.form.roles = response.data.data;
          this.roleErrors = [];
        },
        (code, errors) => {
          this.roleErrors = errors;
        }
      );
    },
    getPermissions() {
      this.$api.get(
        "dashboard/users/" + this.$route.params.id + "/permissions?shortly",
        {},
        (response) => {
          this.form.permissions = response.data.data;
          this.permissionErrors = [];
        },
        (code, errors) => {
          this.permissionErrors = errors;
        }
      );
    },
    openPreference() {
      // @todo: get the user settings from api not from local storage
      let userInfo = { ...this.form };
      Emitter.emit("openPreferences", {
        activeMenu: "account",
        type: "user",
        userInfo,
      });
    },
    handleCommand(key) {
      if (key == "set-passive") {
        this.updateStatus(false);
      } else if (key == "set-active") {
        this.updateStatus(true);
      } else if (key == "change-password") {
        this.passwordResetModalVisible = true;
      }
    },
    updateStatus(status) {
      this.$api.put(
        "users/" + this.form.id,
        { is_active: status },
        () => {
          this.form.is_active = status;
          this.errors = [];
          status
            ? this.$message.success(this.$t("activeted"))
            : this.$message.success(this.$t("deactiveted"));
        },
        (code, errors) => {
          this.errors = errors;
        }
      );
    },
    updateEmailVerification(status) {
      let verified_at = null;
      if (status) {
        verified_at = new moment().format();
      }
      this.$api.put(
        "users/" + this.form.id,
        { email_verified_at: verified_at },
        () => {
          this.form.email_verified_at = verified_at;
          this.errors = [];
        },
        (code, errors) => {
          this.errors = errors;
        }
      );
    },
    updateHasTfa(has_tfa) {
      this.$api.put(
        "users/" + this.form.id,
        { has_tfa: has_tfa },
        () => {
          this.form.has_tfa = has_tfa;
          this.errors = [];
        },
        (code, errors) => {
          this.errors = errors;
        }
      );
    },
    changePassword() {
      this.$api.put(
        "users/" + this.form.id,
        {
          password: this.form.password,
          password_repeat: this.form.password_repeat,
        },
        () => {
          this.$message.success(this.$t("view.user.change_password_success"));
          this.changePasswordErrors = [];
          this.passwordResetModalVisible = false;
        },
        (code, errors) => {
          this.changePasswordErrors = errors;
        }
      );
    },
  },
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
