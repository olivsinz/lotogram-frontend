<template>
  <el-dialog
    v-model:visible="visible"
    custom-class="app-modal-preferences-custom"
    :append-to-body="true"
    width="600px">
    <div class="p-4 bg-primary">
      <div class="row">
        <div class="col-md-8 p-4">
          <h2 class="font-weight-bold mb-3 text-white dark:text-black">
            {{ $t("layout.permission.title") }}
          </h2>
          <span>
            {{ $t("layout.permission.description") }}
          </span>
        </div>
        <div class="col-md-4">
          <app-svg
            style="width: 140px"
            src="/assets/img/vectors/settings-notification.svg"></app-svg>
        </div>
      </div>
    </div>
    <app-list-action
      :description="$t('layout.permission.microphone_access_description')"
      :label="$t('layout.permission.microphone_access_title')"
      :icon="
        permissions.microphone === 'granted'
          ? 'mic-circle-outline'
          : 'mic-circle-off-outline'
      ">
      <el-button
        type="primary"
        v-if="permissions.microphone === 'prompt'"
        size="small"
        @click="getMicrophonePermission">
        {{ $t("layout.permission.microphone_allow") }}
      </el-button>
      <el-button
        type="danger"
        v-else-if="permissions.microphone === 'denied'"
        size="small"
        :disabled="true"
        ><i class="el-icon-circle-close"></i
        >{{ $t("layout.permission.blocked") }}</el-button
      >
      <el-button
        type="primary"
        v-else-if="permissions.microphone === 'granted'"
        size="small"
        :disabled="true"
        ><i class="el-icon-circle-check"></i
        >{{ $t("layout.permission.allowed") }}</el-button
      >
    </app-list-action>
    <app-list-action
      :description="$t('layout.permission.notification_access_title')"
      :label="$t('layout.permission.notification_access_description')"
      :icon="
        permissions.notification === 'granted'
          ? 'notifications-circle-outline'
          : 'notifications-off-circle-outline'
      ">
      <el-button
        type="primary"
        v-if="permissions.notification === 'prompt'"
        size="small"
        @click="getNotificationsPermission"
        ><i class="el-icon-bell"></i
        >{{ $t("layout.permission.allow_notification_access") }}</el-button
      >
      <el-button
        type="danger"
        v-else-if="permissions.notification === 'denied'"
        size="small"
        :disabled="true"
        ><i class="el-icon-circle-close"></i
        >{{ $t("layout.permission.blocked") }}</el-button
      >
      <el-button
        type="primary"
        v-else-if="permissions.notification === 'granted'"
        size="small"
        :disabled="true"
        ><i class="el-icon-circle-check"></i
        >{{ $t("layout.permission.allowed") }}</el-button
      >
    </app-list-action>
  </el-dialog>
</template>
<script>
import Emitter from "@/utils/Emitter";
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      visible: false,
      activeTab: "Chrome",
    };
  },
  computed: {
    ...mapGetters(["permissions"]),
  },
  created() {
    let self = this;
    setTimeout(() => {
      self.checkPermissions();
    }, 5000);
    Emitter.on("openPermission", () => {
      this.visible = true;
    });
  },
  beforeUnmount() {
    Emitter.off("openPermission");
  },
  methods: {
    getMicrophonePermission() {
      navigator.mediaDevices.getUserMedia({ audio: true });
    },
    getNotificationsPermission() {
      Notification.requestPermission();
    },
    checkPermissions() {
      if (
        this.permissions.notification !== "granted" ||
        this.permissions.microphone !== "granted"
      ) {
        this.visible = true;
      } else {
        this.visible = false;
      }
    },
  },
  watch: {
    "permissions.notification": function (val) {
      this.checkPermissions();
    },
    "permissions.microphone": function (val) {
      this.checkPermissions();
    },
  },
};
</script>
<style>
.app-modal-preferences-custom {
  overflow: hidden;
}
.app-modal-preferences-custom .el-dialog__body {
  padding: 0;
}
.app-modal-preferences-custom .el-dialog__header {
  display: none;
}
</style>
