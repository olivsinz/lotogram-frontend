<template>
  <app-list-action
    :label="$t('layout.location.language_title')"
    icon="language"
    :description="$t('layout.location.language_description')"
    :flexible="true">
    <el-select
      :disabled="langLoading"
      v-model="actualUser.language"
      @change="setLang"
      class="app-select-mobile">
      <!--
      <el-option value="tr" :label="$t('language.tr')">
        {{ $t("language.tr") }}
      </el-option>
      -->
      <el-option value="en" :label="$t('language.en')">
        {{ $t("language.en") }}
      </el-option>
    </el-select>
  </app-list-action>
  <app-list-action
    :label="$t('layout.location.location_title')"
    icon="globe"
    :description="$t('layout.location.location_description')"
    :flexible="true">
    <el-select
      v-model="actualUser.settings.location"
      filterable
      @change="setLocation"
      class="app-select-mobile">
      <el-option
        :key="key"
        v-for="(timezone, key) in timezones"
        :value="timezone.value"
        :label="timezone.text">
        {{ timezone.text }}
      </el-option>
    </el-select>
    <small
      v-if="langLoading"
      class="float-right mt-1 text-gray-400 dark:text-dark-500 mr-1"
      >{{ $t("waiting") }}</small
    >
  </app-list-action>
</template>
<script>
import PreferencesComponent from "./../../../mixins/PreferencesComponent";
import { timezones } from "./../../../constans/config";

export default {
  data() {
    return {
      langLoading: false,
    };
  },
  computed: {
    timezones() {
      return timezones;
    },
    isTypeAdmin() {
      return this.$api.isempty(this.userInfo);
    },
    actualUser() {
      return this.$api.isempty(this.userInfo)
        ? this.currentUser
        : this.userInfo;
    },
  },
  props: {
    userInfo: {
      required: false,
      default: () => ({}),
    },
  },
  methods: {
    setLang(value) {
      // if the type is admin, we need to change the language and refresh the page
      if (this.isTypeAdmin) {
        this.langLoading = true;
        document.querySelector("html").setAttribute("lang", value);
        this.$i18n.locale = value;
        this.updateSettings();
        setTimeout(() => {
          this.langLoading = false;
          window.location.href = window.location.href;
        }, 2000);
      } else {
        // if the type is not admin, we don't need to refresh the page, only update user settings
        this.$emit("update-info", this.userInfo);
      }
    },
    setLocation(value) {
      if (this.isTypeAdmin) {
        this.updateSettings();
      } else {
        this.$emit("update-info", this.userInfo);
      }
    },
  },
  mixins: [PreferencesComponent],
};
</script>
