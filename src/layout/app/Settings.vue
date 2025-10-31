<template>
  <Fuller :container="true" class="app-settings" v-model="visible">
    <template #header>
      <div class="">
        <app-title
          icon="sliders-up"
          :description="$t('component.settings.description')">
          {{ $t("component.settings.title") }}
        </app-title>
      </div>
    </template>
    <div class="">
      <app-form-row
        v-for="item in form"
        :label="$t('component.settings.form_' + item.key)"
        :description="
          $t('component.settings.form_' + item.key + '_description')
        ">
        <el-select v-model="item.value">
          <el-option
            v-for="option in item.value_types"
            :label="option.toString()"
            :value="option.toString()"></el-option>
        </el-select>
      </app-form-row>
    </div>
    <template #footer>
      <div class="flex gap-4">
        <app-button
          :fulled="true"
          color="default"
          size="lg"
          @click="visible = false">
          {{ $t("cancel") }}
        </app-button>
        <app-button
          :fulled="true"
          size="lg"
          :loading="loading"
          @click="setValues">
          {{ $t("save") }}
        </app-button>
      </div>
    </template>
  </Fuller>
</template>
<script>
import Emitter from "@/utils/Emitter";
import Fuller from "./../../components/app/Fuller";

export default {
  components: {
    Fuller,
  },
  data() {
    return {
      loading: false,
      visible: false,
      form: [],
      // file_storage_provider: ["SPACE", "S3", "LOCAL"],
      // default_api_language: ["TR", "EN"],
      // email_verification_required: [true, false],
      // wallet_status: [true, false],
      // default_currency_code: ["AED", "USD", "EUR"],
      // invoice_method: ["wallet", "job"],
      // marketplace_address_detail_show: [true, false],
    };
  },
  created() {
    // Listens
    Emitter.on("openSettings", (activeMenu = false) => {
      this.visible = true;
      if (activeMenu) this.activeMenu = activeMenu;
    });
    Emitter.on("closeSettings", () => {
      this.visible = false;
    });
  },
  methods: {
    getValues() {
      this.loading = true;
      this.$api.get(
        "settings",
        {},
        (response) => {
          this.form = response.data.data;
          this.loading = false;
        },
        () => {
          this.loading = false;
        }
      );
    },
    setValues() {
      this.form.forEach((item) => {
        this.loading = true;
        this.$api.put(
          "settings",
          item,
          () => {
            this.loading = false;
          },
          () => {
            this.loading = false;
          }
        );
      });
    },
  },
  beforeUnmount() {
    Emitter.off("openSettings");
    Emitter.off("closeSettings");
  },
  watch: {
    visible(value) {
      if (value) {
        this.getValues();
      }
    },
  },
};
</script>
