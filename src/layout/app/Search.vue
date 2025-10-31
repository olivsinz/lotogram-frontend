<template>
  <slot></slot>
  <Modal size="small" v-model="visible">
    <template #header>
      <div class="p-5 border-b border-gray-100">
        <h6 class="text-lg font-bold mb-3">{{ $t("search") }}</h6>
        <el-input
          ref="searchInput"
          :placeholder="$t('search_placeholder')"
          v-model="searchKey"></el-input>
      </div>
    </template>
    <div class="p-5">
      <app-empty
        :title="$t('layout.search.not_found_title')"
        :description="$t('layout.search.not_found_description')"
        v-if="searchModules.length == 0 && searchKey != ''"></app-empty>
      <app-empty
        :title="$t('layout.search.title')"
        icon="key"
        :description="$t('layout.search.description')"
        v-else-if="searchKey == ''"></app-empty>
      <div v-else>
        <nav class="space-y-1 flex-1">
          <ul>
            <li
              v-for="item in searchModules"
              :key="item.key"
              @click="select(item)"
              class="group transition-all duration-500 flex items-center cursor-pointer px-3 py-2 text-sm rounded-lg text-gray-700 dark:text-dark-200 hover:bg-gray-200 hover:bg-opacity-50 hover:text-gray-900"
              exact>
              <app-icon
                class="w-7 text-xl font-medium text-gray-500 dark:text-dark-400"
                :name="item.icon"
                type="duotone"></app-icon>
              {{ $t("modules." + item.key) }}
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </Modal>
</template>
<script>
import Modal from "../../components/app/Modal.vue";
import Emitter from "../../utils/Emitter";
import { modules } from "../../constans/config";

export default {
  components: {
    Modal,
  },
  props: {},
  data() {
    return {
      activeSearchItem: null,
      searchKey: "",
      errors: [],
      loading: true,
      visible: false,
    };
  },
  computed: {
    searchModules() {
      let searchModules = [];
      if (this.searchKey == "") return true;
      Object.keys(modules).forEach((key) => {
        if (
          modules[key].path != "" &&
          modules[key].path.search(":") == -1 &&
          this.$t("modules." + modules[key].key)
            .toLocaleUpperCase("tr-TR")
            .includes(this.searchKey.toLocaleUpperCase("tr-TR"))
        )
          searchModules.push(modules[key]);
      });

      let self = this;
      searchModules.sort((a, b) => {
        let keyA = self
          .$t("modules." + modules[a.key].key)
          .toLocaleUpperCase("tr-TR");
        let keyB = self
          .$t("modules." + modules[b.key].key)
          .toLocaleUpperCase("tr-TR");
        if (
          keyA.toLowerCase().indexOf(self.searchKey.toLowerCase()) >
          keyB.toLowerCase().indexOf(self.searchKey.toLowerCase())
        ) {
          return 1;
        } else if (
          keyA.toLowerCase().indexOf(self.searchKey.toLowerCase()) <
          keyB.toLowerCase().indexOf(self.searchKey.toLowerCase())
        ) {
          return -1;
        } else {
          if (keyA > keyB) return 1;
          else return -1;
        }
      });
      if (searchModules.length > 0) this.setActive(searchModules[0]);
      return searchModules;
    },
  },
  created() {
    Emitter.on("openSearch", this.open);
    document.addEventListener("keyup", this.handleKeyup);
  },
  beforeUnmount() {
    Emitter.off("openSearch", this.open);
    document.removeEventListener("keyup", this.handleKeyup);
  },
  methods: {
    setActive(item) {
      this.activeSearchItem = item;
    },
    select(item = null) {
      if (item) this.setActive(item);
      this.visible = false;
      this.$router.push(this.activeSearchItem.path);
    },
    handleKeyup(event) {
      if(this.visible == false) return;
      if (event.code == "ArrowDown") {
        let index = this.searchModules.findIndex(
          (item) => item.key == this.activeSearchItem.key
        );
        if (index != -1) {
          if (this.searchModules[index + 1])
            this.select(this.searchModules[index + 1]);
          else this.select(this.searchModules[0]);
        }
      }
      if (event.code == "ArrowUp") {
        if (!this.activeSearchItem.key && !this.loading) {
          this.select(this.searchModules[0]);
          return;
        }
        let index = this.searchModules.findIndex(
          (item) => item.key == this.activeSearchItem.key
        );
        if (index != -1) {
          if (this.searchModules[index - 1])
            this.activeSearchItem = this.searchModules[index - 1];
          else
            this.activeSearchItem =
              this.searchModules[this.searchModules.length - 1];
        }
      }
      if (event.code == "Command") {
        this.open();
      }
    },
    open() {
      this.searchKey = "";
      this.visible = true;
      this.$nextTick(() => {
        this.$refs.searchInput.focus();
      });
    },
  },
};
</script>
