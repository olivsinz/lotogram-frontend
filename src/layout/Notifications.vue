<template>
  <Modal size="medium" v-model="visible">
    <template #header>
      <div class="p-6 border-b border-gray-100 dark:border-dark-700">
        <h6 class="text-lg font-bold">{{ $t("layout.notifications.name") }}</h6>
      </div>
    </template>
    <div class="py-4 break-word">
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
              :class="scope.row.readed_at ? 'bg-white dark:bg-dark-800' : 'bg-indigo-50 dark:bg-dark-900'"
              class="relative border-b border-gray-100 dark:border-dark-700 text-gray-700 dark:text-dark-200 hover:bg-white-100 py-5 md:px-6 px-3 focus-within:ring-2 focus-within:ring-inset">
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
                    <div class="flex-1 flex flex-col sm:flex-row">
                      <div class="w-full">
                        <h2 class="text-sm font-semibold text-gray-900 dark:text-dark-50 md:w-auto flex items-center">
                          {{ scope.row.title }}
                          <app-badge
                            class="text-gray-600 dark:text-dark-300 ml-3"
                            type="text"
                            prefix-icon="calendar">
                            <app-text-date
                              type="created"
                              :text="scope.row.created_at" class="md:text-sm text-xs"></app-text-date>
                          </app-badge>
                        </h2>
                        <span class="text-sm text-gray-600 dark:text-dark-300 w-auto">
                          {{ scope.row.description }}
                        </span>
                      </div>
                      <div class="min-w-fit flex items-center">
                        <app-button
                          v-if="isClickable(scope.row)"
                          @click="goTo(scope.row)"
                          class="mt-2 md:ml-2"
                          :flexible = true
                          size="sm"
                          prefix-icon="eye">
                          {{ $t("layout.notifications.view") }}
                        </app-button>
                      </div>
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
          <app-button @click="openPermissionsSettings()">
            {{ $t("layout.notifications.set_permissions") }}
          </app-button>
        </app-empty>
      </template>
    </div>
    <template #footer>
      <div class="p-6 bg-gray-100 dark:bg-dark-800">
        <div>
          <div class="flex">
            <div class="flex-1 text-left">
              <app-badge
                v-if="notifications.length > 0"
                @click="clearNotificationsConfirmShow()"
                class="cursor-pointer text-gray-900 dark:text-dark-50 mr-3 hover:text-red-500"
                type="text"
                prefix-icon="trash">
                {{ $t("layout.notifications.clear") }}
              </app-badge>
              <app-badge
                v-if="notifications.length > 0"
                @click="readNotificationsConfirmShow()"
                class="cursor-pointer text-gray-900 dark:text-dark-50 hover:text-indigo-500"
                type="text"
                prefix-icon="eye">
                {{ $t("layout.notifications.read") }}
              </app-badge>
            </div>
            <div
              class="w-auto cursor-pointer"
              @click="openNotificationSettings">
              <app-icon name="gear mr-3"></app-icon>
            </div>
          </div>
        </div>
      </div>
    </template>
  </Modal>
  <Confirm
    v-model="clearNotificationsConfirmVisible"
    :title="$t('layout.notifications.clear_title')"
    @confirm="clear()"
    @cancel="show()"
    confirmButtonIcon="trash"
    :confirmButtonText="$t('layout.notifications.clear')"
    :description="$t('layout.notifications.clear_description')"></Confirm>
  <Confirm
    v-model="readNotificationsConfirmVisible"
    :title="$t('layout.notifications.read_title')"
    @confirm="read()"
    @cancel="show()"
    confirmButtonIcon="trash"
    :confirmButtonText="$t('layout.notifications.read')"
    :description="$t('layout.notifications.read_description')"></Confirm>
</template>
<script>
import Emitter from "@/utils/Emitter";
import { mapActions, mapGetters } from "vuex";
import Modal from "./../components/app/Modal.vue";
import Confirm from "./../components/app/Confirm.vue";
import { modules } from "@/constans/config";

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
      readNotificationsConfirmVisible: false,
      visible: false,
    };
  },
  computed: {
    ...mapGetters(["notifications", "currentUser", "permissions"]),
    sortedNotifications() {
      return this.notifications.slice().reverse();
    },
  },
  created() {
    this.listenEvents();
  },
  beforeUnmount() {
    this.removeEvents();
  },
  methods: {
    ...mapActions([
      "updateCurrentUser",
      "clearNotifications",
      "pushNotification",
    ]),
    listenEvents() {
      Emitter.on("openNotifications", this.show);
    },
    removeEvents() {
      Emitter.off("openNotifications", this.show);
    },
    icon(notification) {
      return modules[notification.module + ".index"]
        ? modules[notification.module + ".index"].icon
        : "user";
    },
    handleLoad(list) {
      this.notifications = list;
      this.read()
    },
    goTo(notification) {
      if (modules[notification.module]) {
        this.visible = false;
        this.$router.push(
          modules[notification.module].path.replace(
              ":id",
              "uuid" in notification.payload ? notification.payload.uuid : notification.payload.id
          )
        );
      }
      else if (modules[notification.module + ".index"]) {
        this.visible = false;
        this.$router.push(
          modules[notification.module + ".index"].path +
            "/" +
            notification.payload.uuid
        );
      } else {
        return false;
      }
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
    isClickable(notification) {
        if(modules[notification.module] || modules[notification.module + ".index"]){
            return true;
        }
        return false;
    }
  },
};
</script>
