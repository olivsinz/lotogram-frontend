<template>
  <div class="px-8" v-if="loading">
    <app-skeleton></app-skeleton>
  </div>
  <div v-else class="h-full flex flex-col">
    <div
      class="bg-white border-y border-gray-100 px-12 sm:px-8 py-3.5 sticky top-0 z-20 text-center">
      <div class="bg-gray-100 rounded-full p-1 flex w-auto">
        <div
          v-for="(group, key) in groups"
          @click="activeGroup = key"
          class="flex w-auto capitalize gap-2 items-center cursor-pointer hover:text-black rounded-full px-3 py-1.5"
          :class="
            activeGroup == key
              ? 'bg-white text-black shadow-sm dark:text-white'
              : 'text-gray-500'
          ">
          {{ key }}
        </div>
      </div>
    </div>
    <div class="">
      <template v-for="(group, index) in groups">
        <div v-if="index == activeGroup">
          <app-list-action
            v-for="item in group"
            :label="$t('component.settings.form_' + item.key)"
            :description="
              $t('component.settings.form_' + item.key + '_description')
            "
            :icon="icons[item.key] || 'gear'"
            :flexible="true">
            <template v-if="item.detail.type == 'select'">
              <el-select @change="setValue(item)" v-model="item.value">
                <el-option
                  v-for="option in item.detail.values"
                  :label="option.toString()"
                  :value="option.toString()"></el-option>
              </el-select>
            </template>
            <template v-else-if="item.detail.type == 'boolean'">
              <el-switch
                @change="setValue(item)"
                v-model="item.value"></el-switch>
            </template>
            <template v-else>
              <el-input @input="setValue(item)" v-model="item.value"></el-input>
            </template>
          </app-list-action>
        </div>
      </template>
    </div>
    <div
      v-if="saveLoading"
      class="sticky bg-white bottom-0 p-5 border-t border-gray-100 text-center">
      {{ $t("loading") }}
    </div>
  </div>
</template>
<script>
import { mapMutations } from "vuex";
import PreferencesComponent from "./../../../mixins/PreferencesComponent";

export default {
  data() {
    return {
      timeout: null,
      activeGroup: "general",
      loading: false,
      saveLoading: false,
      settings: [],
      form: [],
      groups: {},
      icons: {
        file_storage_provider: "floppy-disk",
        default_api_language: "language",
        email_verification_required: "exclamation-circle",
        wallet_status: "wallet",
        default_currency_code: "dollar-sign",
        invoice_method: "file-text",
        marketplace_address_detail_show: "address-card",
      },
    };
  },
  created() {
    this.getValues();
  },
  methods: {
    ...mapMutations(["clearCache"]),
    getValues() {
      this.loading = true;
      this.$api.get(
        "settings",
        { per_page: 1000 },
        (response) => {
          this.loading = false;
          response.data.data.forEach((item) => {
            if (item.detail) {
              if (!this.groups[item.detail.group])
                this.groups[item.detail.group] = [];
              this.groups[item.detail.group].push(item);
            }
          });
          this.form = response.data.data;
        },
        () => {
          this.loading = false;
        }
      );
    },
    setValue(item) {
      this.saveLoading = true;
      clearTimeout(this.timeout);
      this.timeout = setTimeout(() => {
        this.$api.put(
          "settings",
          item,
          () => {
            this.clearCache();
            this.saveLoading = false;
          },
          () => {
            this.saveLoading = false;
          }
        );
      }, 500);
    },
  },
  beforeUnmount() {},
  mixins: [PreferencesComponent],
};
</script>
