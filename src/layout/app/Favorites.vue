<template>
  <div class="flex-shrink-0 w-full py-5 px-2 block">
    <div class="space-y-1">
      <h3
        class="px-3 text-xs items-center flex w-full h-5 text-gray-500 dark:text-dark-400 uppercase">
        <span
          class="flex-1 tracking-wider"
          v-if="currentUser.settings.favorites.length > 0">
          {{ $t("layout.favorites.name") }}
        </span>
        <span v-else class="flex-1">&nbsp;</span>

        <span class="float-right w-auto text-right">
          <el-popover
            placement="top"
            width="400"
            v-model:visible="successPopoverVisible"
            trigger="manual">
            <template v-if="!is_favorite" #reference>
              <span class="float-right" @click="addFavorite">
                <el-tooltip
                  effect="dark"
                  :content="$t('layout.favorites.favorites_add')"
                  placement="top">
                  <app-icon name="star" class="text-sm"></app-icon>
                </el-tooltip>
              </span>
            </template>
            <template v-else #reference>
              <span
                class="text-md pointer i-con-h-a active-favorite"
                @click="removeFavorite">
                <el-tooltip
                  effect="dark"
                  :content="$t('layout.favorites.favorites_cancel')"
                  placement="top">
                  <app-icon
                    name="star"
                    class="text-indigo-700 text-sm"
                    type="solid"></app-icon>
                </el-tooltip>
              </span>
            </template>
            <div
              class="px-4 pt-4 pb-2 text-gray-500 dark:text-dark-400 font-normal text-center">
              <i class="el-icon-star-off mr-1"></i>
              {{ $t("layout.favorites.favorites_added") }}
            </div>
            <div class="text-right flex space-x-3 mt-1 px-4 pb-4">
              <el-popover
                placement="right"
                width="350"
                v-model:visible="formPopoverVisible"
                trigger="manual">
                <div class="p-2 pt-1">
                  <template v-if="formPopoverVisible">
                    <div class="p-4">
                      <app-form-row label="Bağlantı Türü">
                        <el-radio-group v-model="form.type">
                          <el-radio label="internal" border>
                            {{ $t("layout.favorites.internal_link") }}
                          </el-radio>
                          <el-radio label="external" border>
                            {{ $t("layout.favorites.external_link") }}
                          </el-radio>
                        </el-radio-group>
                      </app-form-row>
                      <app-form-row :label="$t('layout.favorites.connection')">
                        <el-input
                          v-if="form.type === 'internal'"
                          v-model="form.url"></el-input>
                        <el-input
                          v-else
                          v-model="form.url"
                          @change="setName(0)">
                          <template #suffix>
                            <img
                              class="el-input__image"
                              :src="getFavicon(form.url)"
                              alt="" />
                          </template>
                        </el-input>
                      </app-form-row>
                      <app-form-row
                        :label="$t('layout.favorites.connection_title')">
                        <el-input v-model="form.title"></el-input>
                      </app-form-row>
                      <app-form-row
                        v-if="form.type === 'internal'"
                        :label="$t('icon')">
                        <app-form-icon-input
                          v-model="form.icon"></app-form-icon-input>
                      </app-form-row>
                      <app-form-row
                        v-if="form.type === 'internal'"
                        :label="$t('open_new_tab')">
                        <el-switch v-model="form.blank"></el-switch>
                      </app-form-row>
                    </div>
                  </template>
                </div>
                <div class="text-right flex space-x-3 mt-1 px-4 pb-4">
                  <app-button
                    color="default"
                    class="flex-1"
                    @click="formPopoverVisible = false"
                    >{{ $t("cancel") }}
                  </app-button>
                  <app-button
                    color="primary"
                    class="flex-1"
                    @click="saveCustomizeFavorite"
                    >{{ $t("save") }}</app-button
                  >
                </div>
                <template #reference>
                  <app-button
                    class="flex-1"
                    color="default"
                    @click="customizeFavorite">
                    {{ $t("customize") }}
                  </app-button>
                </template>
              </el-popover>
              <app-button
                class="flex-1"
                color="primary"
                @click="successPopoverVisible = false">
                {{ $t("ok") }}
              </app-button>
            </div>
          </el-popover>
        </span>
      </h3>
      <div>
        <template v-for="item in currentUser.settings.favorites">
          <a
            v-if="item.type == 'internal'"
            :href="'/app' + item.url"
            :target="item.blank ? '_blank' : '_self'"
            class="group flex items-center px-3 py-2 text-sm text-gray-600 dark:text-dark-300 rounded-md hover:text-gray-900">
            <div
              class="transition-all duration-300 group-hover:w-5 block group-hover:opacity-100 w-0 opacity-0">
              <app-icon
                type="regular"
                :name="item.icon"
                class="text-xs text-gray-700 dark:text-dark-200"></app-icon>
            </div>
            <span class="flex-1 truncate">
              {{ item.title }}
            </span>
          </a>
          <a
            class="group flex items-center px-3 py-2 text-sm text-gray-600 dark:text-dark-300 rounded-md hover:text-gray-900"
            v-else
            :href="item.url"
            target="_blank">
            <div
              class="transition-all duration-300 group-hover:w-5 block group-hover:opacity-100 w-0 opacity-0">
              <app-icon
                v-if="item.type == 'internal'"
                type="regular"
                name="user"
                class="text-xs text-gray-700 dark:text-dark-200"></app-icon>
              <img
                class="mr-1 w-3 h-3"
                v-else
                :src="getFavicon(item.url)"
                alt="" />
            </div>
            <span class="truncate flex-1">
              {{ item.title }}
            </span>
            <span
              class="group-hover:opacity-100 opacity-0"
              v-if="(item.type = 'external')">
              <app-icon
                type="regular"
                name="external-link"
                class="text-xs text-gray-700 dark:text-dark-200"></app-icon>
            </span>
          </a>
        </template>
      </div>
    </div>
  </div>
</template>
<script>
import { mapActions, mapGetters } from "vuex";

export default {
  data() {
    return {
      is_favorite: false,
      successPopoverVisible: false,
      formPopoverVisible: false,
      form: {
        type: "internal",
        title: "",
        url: "",
        blank: false,
        icon: "",
      },
    };
  },
  computed: {
    ...mapGetters(["currentUser"]),
  },
  watch: {
    $route: function (value) {
      this.checkFavorite();
    },
  },
  created() {
    this.checkFavorite();
  },
  methods: {
    ...mapActions(["updateCurrentUser"]),
    getFavicon(url) {
      return "https://api.statvoo.com/favicon/?url=" + url;
    },
    setName(key) {
      if (this.ifValidURL(this.form.url)) {
        this.form.name = this.getUrlBaseName(this.form.url);
      } else {
        this.form.name = "Özel Bağlantı";
      }
    },
    getUrlBaseName(str) {
      let core = str.split("//");
      let base = "";
      if (typeof core[1] !== "undefined") {
        base = core[1].split("/");
        if (typeof base[1] !== "undefined" > 0) {
          base = base[0];
        } else {
          base = core[1];
        }
      }
      base = base.split(".");
      base = base[1];
      return base;
    },
    ifValidURL(str) {
      let pattern = new RegExp(
        "^(https?:\\/\\/)?" + // protocol
          "((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|" + // domain name
          "((\\d{1,3}\\.){3}\\d{1,3}))" + // OR ip (v4) address
          "(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*" + // port and path
          "(\\?[;&a-z\\d%_.~+=-]*)?" + // query string
          "(\\#[-a-z\\d_]*)?$",
        "i"
      ); // fragment locator
      return !!pattern.test(str);
    },
    checkFavorite() {
      let check = false;
      this.currentUser.settings.favorites.forEach((item) => {
        if (item.url === this.$route.fullPath) check = true;
      });
      this.is_favorite = check;
    },
    removeFavorite() {
      let favoriteKey = null;
      this.currentUser.settings.favorites.forEach((item, key) => {
        if (item.url === this.$route.fullPath) favoriteKey = key;
      });
      if (favoriteKey !== null)
        this.currentUser.settings.favorites.splice(favoriteKey, 1);
      this.checkFavorite();
      this.successPopoverVisible = false;
      this.updateCurrentUser();
    },
    addFavorite() {
      let favorite = {
        type: "internal",
        title: this.$t("modules." + this.$route.meta.key),
        url: this.$route.fullPath,
        blank: false,
        icon: this.$route.meta.icon,
      };
      this.currentUser.settings.favorites.unshift(favorite);
      this.successPopoverVisible = true;
      this.checkFavorite();
      this.updateCurrentUser();
    },
    customizeFavorite() {
      this.form = this.currentUser.settings.favorites[0];
      this.formPopoverVisible = true;
    },
    saveCustomizeFavorite() {
      if (this.form.type !== "internal") {
        if (
          !this.form.url.startsWith("http://") &&
          !this.form.url.startsWith("https://")
        ) {
          this.form.url = "http://" + this.form.url;
        }
      }
      this.currentUser.settings.favorites[0] = this.form;
      this.formPopoverVisible = false;
      this.successPopoverVisible = false;
      this.checkFavorite();
      this.updateCurrentUser();
    },
  },
};
</script>
<style>
.el-radio-group {
  display: flex;
}

.el-input__image {
  height: 16px;
  width: 16px;
  margin-top: 8px;
  margin-right: 5px;
}

.el-radio-group label {
  flex: 1;
  margin: 0;
}
</style>
