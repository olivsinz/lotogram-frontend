<template>
  <me-module>
    <me-module-main>
      <me-module-header>
        <template #action>
          <div class="flex">
            <div class="flex-1 flex space-x-3">
              <app-button
                class="hidden sm:block"
                v-if="notifications.length > 0"
                @click="clearNotificationsConfirmShow()"
                color="default"
                prefix-icon="trash">
                {{ $t("layout.notifications.clear") }}
              </app-button>
              <app-button
                class="block sm:hidden"
                color="default"
                @click="clearNotificationsConfirmShow()">
                <app-icon name="trash"></app-icon>
              </app-button>
              <app-button
                color="default"
                @click="$router.push('/account/me?tab=notification')">
                <app-icon name="gear"></app-icon>
              </app-button>
            </div>
          </div>
        </template>
      </me-module-header>
      <me-module-body width="lg">
        <div class="w-full rounded-2xl overflow-hidden md:mt-0 mt-10">
          <template v-if="permissions.notifications == 'granted'">
            <app-list
              @list-load="handleLoad"
              :title="$t('layout.notifications.none')"
              :description="$t('layout.notifications.none_description')"
              icon="bell"
              ref="notifications"
              url="me/notifications">
              <template v-slot="scope">
                <div
                  :class="scope.row.readed_at ? 'bg-gray-50' : 'bg-indigo-50'"
                  class="relative border-b border-gray-100 text-gray-700 dark:text-dark-200 hover:bg-white-100 py-5 px-6 focus-within:ring-2 focus-within:ring-inset">
                  <div class="flex justify-between space-x-3">
                    <div class="min-w-0 flex-1">
                      <div class="flex items-top focus:outline-none">
                        <div class="w-auto pr-3">
                          <div
                            class="flex items-center justify-center h-12 w-12 bg-indigo-100 rounded-full">
                            <app-icon
                              :name="icon(scope.row)"
                              class="text-indigo-700"
                              type="duotone"></app-icon>
                          </div>
                        </div>
                        <div class="flex-1">
                          <h2 class="text-md font-semibold text-gray-900 dark:text-dark-50">
                            {{ scope.row.title }}
                          </h2>
                          <app-badge
                            class="mt-1.5 text-gray-600 dark:text-dark-300"
                            type="text"
                            prefix-icon="calendar">
                            <app-text-date
                              type="created"
                              :text="scope.row.created_at"></app-text-date>
                          </app-badge>
                          <span
                            class="text-sm my-1.5 text-gray-600 dark:text-dark-300 block break-word">
                            {{ scope.row.description }}
                          </span>
                          <div class="w-auto block sm:hidden">
                            <app-button
                              @click="goTo(scope.row)"
                              class="mt-2 max-w-sm"
                              size="sm"
                              :flexible="true"
                              prefix-icon="eye">
                              {{ $t("layout.notifications.view") }}
                            </app-button>
                          </div>
                        </div>
                        <div class="w-auto hidden sm:block">
                          <app-button
                            v-if="isClickable(scope.row)"
                            @click="goTo(scope.row)"
                            class="mt-2"
                            size="sm"
                            prefix-icon="eye">
                            {{ $t("layout.notifications.view") }}
                          </app-button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </template>
            </app-list>
          </template>
          <template v-else>
            <app-empty
              :title="$t('layout.notifications.allow')"
              :description="$t('layout.notifications.description')"
              icon="bell-slash">
              <app-button @click="$router.push('/account/me?tab=permission')">
                {{ $t("layout.notifications.set_permissions") }}
              </app-button>
            </app-empty>
          </template>
        </div>
      </me-module-body>
    </me-module-main>
  </me-module>
  <Confirm
    v-model="clearNotificationsConfirmVisible"
    :title="$t('layout.notifications.clear_title')"
    @confirm="clear()"
    @cancel="show()"
    confirmButtonIcon="trash"
    :confirmButtonText="$t('layout.notifications.clear')"
    :description="$t('layout.notifications.clear_description')"></Confirm>
</template>
<script>
import Emitter from "@/utils/Emitter";
import { mapActions, mapGetters } from "vuex";
import Modal from "@/components/app/Modal.vue";
import Confirm from "@/components/app/Confirm.vue";
import { modules } from "@/constans/config";
import Notification from "@/utils/Notification";

export default {
  components: {
    Modal,
    Confirm,
  },
  data() {
    return {
      errors: [],
      notifications: [],
      clearNotificationsConfirmVisible: false,
      visible: false,
    };
  },
  computed: {
    ...mapGetters(["notifications", "currentUser", "permissions"]),
    sortedNotifications() {
      return this.notifications.slice().reverse();
    },
  },
  methods: {
    ...mapActions([
      "updateCurrentUser",
      "clearNotifications",
      "pushNotification",
    ]),
    ...Notification,
    handleLoad(list) {
      this.notifications = list;
      this.read()
    },
    getNotifications() {
      this.$refs.notifications.refresh();
    },
    read() {
      this.$api.put(
        "me/notifications/read",
        {},
        (response) => {
          this.show();
          this.errors = [];
        },
        (code, errors) => {
          this.show();
          this.errors = errors;
        }
      );
    },
    clear() {
      this.$api.delete(
        "me/notifications",
        {},
        (response) => {
          this.getNotifications();
          this.show();
          this.errors = [];
        },
        (code, errors) => {
          this.show();
          this.errors = errors;
        }
      );
    },
    show() {
      this.visible = true;
    },
    hide() {
      this.visible = false;
    },
    readNotificationsConfirmShow() {
      this.hide();
      this.readNotificationsConfirmVisible = true;
    },
    clearNotificationsConfirmShow() {
      this.hide();
      this.clearNotificationsConfirmVisible = true;
    },
    openNotificationSettings() {
      this.visible = false;
      Emitter.emit("openPreferences", { activeMenu: "notification" });
    },
    openPermissionsSettings() {
      this.visible = false;
      Emitter.emit("openPreferences", { activeMenu: "permission" });
    },
  },
};
</script>
