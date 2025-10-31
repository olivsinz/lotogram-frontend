<template>
  <app-list-action
    :label="$t('layout.notifications.name')"
    :icon="currentUser.settings['notifications'] ? 'bell' : 'bell-slash'">
    <el-switch
      v-model="actualUser.settings['notifications']"
      @input="handleChangeNotification"></el-switch>
  </app-list-action>
  <app-list-action
    :disabled="!actualUser.settings['notifications']"
    :label="$t('layout.notifications.online_notification')"
    icon="eye"
    :description="$t('layout.notifications.online_notification_description')">
    <el-switch
      v-model="actualUser.settings['notifications_online']"
      @input="
        handleChangeSingleNotification($event, 'notifications_online')
      "></el-switch>
  </app-list-action>
  <app-list-action
    :disabled="!actualUser.settings['notifications']"
    :label="$t('layout.notifications.chat_notification')"
    icon="eye"
    :description="$t('layout.notifications.chat_notification_description')">
    <el-switch
      v-model="actualUser.settings['notifications_chat']"
      @input="
        handleChangeSingleNotification($event, 'notifications_chat')
      "></el-switch>
  </app-list-action>
  <app-list-action
    :disabled="!actualUser.settings['notifications']"
    :label="$t('layout.notifications.other_description')"
    icon="eye">
    <el-switch
      v-model="actualUser.settings['notifications_other']"
      @input="
        handleChangeSingleNotification($event, 'notifications_other')
      "></el-switch>
  </app-list-action>
</template>
<script>
import PreferencesComponent from "./../../../mixins/PreferencesComponent";
export default {
  data() {
    return {};
  },
  props: {
    // if it's empty, then the settings for admin, if not empty, it's for some user
    userInfo: {
      required: false,
      default: () => ({}),
    },
  },
  computed: {
    isTypeAdmin() {
      return this.$api.isempty(this.userInfo);
    },
    // if we have userInfo, then we don't have to change currentUser
    actualUser() {
      return this.$api.isempty(this.userInfo)
        ? this.currentUser
        : this.userInfo;
    },
  },
  mixins: [PreferencesComponent],
  methods: {
    // to change all the notifications types
    handleChangeNotification(value) {
      // when the type admin, we change the current user
      if (this.isTypeAdmin) {
        this.currentUser.settings["notifications"] = value;
        this.currentUser.settings["notifications_online"] = value;
        this.currentUser.settings["notifications_chat"] = value;
        this.currentUser.settings["notifications_other"] = value;
        this.updateSettings();
      } else {
        //when the type is not admin, we need to update user settings from the API
        this.userInfo.settings["notifications"] = value;
        this.userInfo.settings["notifications_online"] = value;
        this.userInfo.settings["notifications_chat"] = value;
        this.userInfo.settings["notifications_other"] = value;
        this.$emit("update-info", this.userInfo);
      }
    },
    // tp change only one option of notifications
    handleChangeSingleNotification(value, key) {
      if (this.isTypeAdmin) {
        this.currentUser.settings[key] = value;
        this.updateSettings();
      } else {
        this.userInfo.settings[key] = value;
        this.$emit("update-info", this.userInfo);
      }
    },
  },
};
</script>
