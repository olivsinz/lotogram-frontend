<template>
  <slot></slot>
  <Modal size="small" v-model="visible">
    <template #header>
      <div class="px-5 py-5 border-b border-gray-100">
        <h6 class="text-lg font-bold mb-3">
          {{ $t("layout.developerconsole.title") }}
        </h6>
        <div class="flex md:gap-5 gap-1 flex-col sm:flex-row">
          <app-button
            prefix-icon="user"
            :color="activeTab == 'user' ? 'primary' : 'default'"
            @click="activeTab = 'user'"
            class="md:flex-1">
            {{ $t("user") }}
          </app-button>
          <app-button
            prefix-icon="cog"
            :color="activeTab == 'variables' ? 'primary' : 'default'"
            @click="activeTab = 'variables'"
            class="md:flex-1">
            {{ $t("layout.developerconsole.name") }}
          </app-button>
          <app-button
            prefix-icon="globe"
            :color="activeTab == 'language' ? 'primary' : 'default'"
            @click="activeTab = 'language'"
            class="md:flex-1">
            {{ $t("layout.developerconsole.language") }}
          </app-button>
          <app-button
            prefix-icon="telescope"
            :color="activeTab == 'language' ? 'primary' : 'default'"
            @click="goTelescope"
            class="md:flex-1">
            {{ $t("layout.developerconsole.telescope") }}
          </app-button>
        </div>
      </div>
    </template>

    <div class="p-5">
      <template v-if="activeTab == 'user'">
        <pre
          class="r-3x mt-2 text-gray-900 dark:text-dark-50 rounded-xl text-xs">
            {{ currentUser }}
        </pre>
      </template>
      <template v-if="activeTab == 'variables'">
        <div class="row mt-1" v-for="(item, key) in envParams">
          <div class="col-5">
            <small class="font-weight-500 text-muted">{{ key }}</small>
          </div>
          <div class="col-7" style="font-family: monospace !important">
            {{ item }}
          </div>
        </div>
      </template>
      <template v-if="activeTab == 'language'">
        <app-form-row
          :label="$t('layout.developerconsole.lang_download')"
          :description="
            $t('layout.developerconsole.lang_download_description')
          ">
          <app-button @click="getLangDiffs">
            {{ $t("layout.developerconsole.get_language_diffs") }}
          </app-button>
        </app-form-row>
        <app-form-row
          :label="$t('layout.developerconsole.lang_upload')"
          :description="$t('layout.developerconsole.lang_upload_description')">
          <app-file v-model="langFile" :multiple="false"></app-file>
          {{ langFile }}
        </app-form-row>
      </template>
    </div>
    <template #footer>
      <div class="px-5 py-5 border-t border-gray-100">
        <app-clipboard :content="currentUser.api_token">
          <app-button prefix-icon="copy" color="default">
            {{ $t("layout.developerconsole.token_copy") }}
          </app-button>
          <a id="downloadAnchorElem" class="hidden"></a>
        </app-clipboard>
      </div>
    </template>
  </Modal>
</template>
<script>
import Emitter from "@/utils/Emitter";
import { mapActions, mapGetters } from "vuex";
import Modal from "../components/app/Modal.vue";
import { addedDiff } from "deep-object-diff";

export default {
  components: {
    Modal,
  },
  data() {
    return {
      base_url: window.location.hostname,
      visible: false,
      activeTab: "user",
      langFile: null,
    };
  },
  computed: {
    ...mapGetters(["currentUser"]),
    envParams() {
      return process.env;
    },
  },
  created() {
    Emitter.on("openDeveloperConsole", () => {
      this.visible = true;
    });
  },
  beforeUnmount() {
    Emitter.off("openDeveloperConsole");
  },
  methods: {
    goTelescope() {
      window.location.href =
        "https:" +
        this.base_url +
        "/telescope?token=" +
        this.currentUser.api_token;
    },
    getEnFile() {
      const tr = require("./../locales/tr.json");
      const en = require("./../locales/en.json");
      const diffs = addedDiff(en, tr);
      const dataStr =
        "data:text/json;charset=utf-8," +
        encodeURIComponent(
          JSON.stringify({
            ...tr,
            ...en,
          })
        );
      const dlAnchorElem = document.getElementById("downloadAnchorElem");
      dlAnchorElem.setAttribute("href", dataStr);
      dlAnchorElem.setAttribute("download", "en.json");
      dlAnchorElem.click();
    },
    getLangDiffs() {
      const tr = require("./../locales/tr.json");
      const en = require("./../locales/en.json");
      const diffs = addedDiff(en, tr);
      const dataStr =
        "data:text/json;charset=utf-8," +
        encodeURIComponent(JSON.stringify(diffs));
      const dlAnchorElem = document.getElementById("downloadAnchorElem");
      dlAnchorElem.setAttribute("href", dataStr);
      dlAnchorElem.setAttribute("download", "en-diffs.json");
      dlAnchorElem.click();
    },
    isObject(item) {
      return item && typeof item === "object" && !Array.isArray(item);
    },
    mergeDeep(target, ...sources) {
      if (!sources.length) return target;
      const source = sources.shift();

      if (this.isObject(target) && this.isObject(source)) {
        for (const key in source) {
          if (this.isObject(source[key])) {
            if (!target[key]) Object.assign(target, { [key]: {} });
            this.mergeDeep(target[key], source[key]);
          } else {
            Object.assign(target, { [key]: source[key] });
          }
        }
      }

      return this.mergeDeep(target, ...sources);
    },
    mergeLang(enNew) {
      const tr = require("./../locales/tr.json");
      const en = require("./../locales/en.json");
      let loaded = this.mergeDeep(en, JSON.parse(enNew));
      const dataStr =
        "data:text/json;charset=utf-8," +
        encodeURIComponent(JSON.stringify(loaded));
      const dlAnchorElem = document.getElementById("downloadAnchorElem");
      dlAnchorElem.setAttribute("href", dataStr);
      dlAnchorElem.setAttribute("download", "en-diffs.json");
      dlAnchorElem.click();
    },
  },
  watch: {
    langFile(value) {
      let reader = new FileReader();
      let self = this;
      reader.onload = (event) => {
        self.mergeLang(event.target.result);
      };
      reader.readAsText(value);
    },
  },
};
</script>
