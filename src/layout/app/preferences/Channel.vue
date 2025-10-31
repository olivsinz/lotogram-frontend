<template>
  <h2 class="mx-8 md:mt-0 mt-5 font-bold dark:text-white">
    {{ $t("layout.channel.email_sending_title") }}
  </h2>
  <app-list-action :label="$t('layout.channel.email_sending')" icon="at">
    <el-switch
      v-model="actualUser.settings['email']"
      @input="handleChangeEmail"></el-switch>
  </app-list-action>
  <app-list-action
    :disabled="!actualUser.settings['email']"
    icon="badge-percent"
    :label="$t('layout.channel.campaign_notifications_title')"
    :description="$t('layout.channel.campaign_notifications_description')">
    <el-switch
      v-model="actualUser.settings['email_campaign']"
      @input="handleChangeSingleChannel($event, 'email_campaign')"></el-switch>
  </app-list-action>
  <h2 class="mx-8 md:mt-0 mt-5 font-bold dark:text-white">
    {{ $t("layout.channel.sms_sending_title") }}
  </h2>
  <app-list-action :label="$t('layout.channel.sms_sending')" icon="message-sms">
    <el-switch
      v-model="actualUser.settings['sms']"
      @input="handleChangeSms"></el-switch>
  </app-list-action>
  <app-list-action
    :disabled="!actualUser.settings['sms']"
    icon="badge-percent"
    :label="$t('layout.channel.campaign_notifications_title')"
    :description="$t('layout.channel.campaign_notifications_description')">
    <el-switch
      v-model="actualUser.settings['sms_campaign']"
      @input="handleChangeSingleChannel($event, 'sms_campaign')"></el-switch>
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
    // to change all the email types
    handleChangeEmail(value) {
      // when the type is admin, we change the current user
      if (this.isTypeAdmin) {
        this.currentUser.settings["email"] = value;
        this.currentUser.settings["email_campaign"] = value;
        this.updateSettings();
      } else {
        this.userInfo.settings["email"] = value;
        this.userInfo.settings["email_campaign"] = value;
        this.$emit("update-info", this.userInfo);
      }
    },
    //when the type is not admin, we need to update user settings from the API
    handleChangeSingleChannel(value, key) {
      if (this.isTypeAdmin) {
        this.currentUser.settings[key] = value;
        this.updateSettings();
      } else {
        this.userInfo.settings[key] = value;
        this.$emit("update-info", this.userInfo);
      }
    },
    handleChangeSms(value) {
      if (this.isTypeAdmin) {
        this.currentUser.settings["sms"] = value;
        this.currentUser.settings["sms_campaign"] = value;
        this.updateSettings();
      } else {
        this.userInfo.settings["sms"] = value;
        this.userInfo.settings["sms_campaign"] = value;
        this.$emit("update-info", this.userInfo);
      }
    },
  },
};
</script>
