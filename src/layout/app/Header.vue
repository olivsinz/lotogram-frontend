<template></template>
<script>
import { mapActions, mapGetters } from "vuex";
import { modules } from "@/constans/config";
import Emitter from "@/utils/Emitter";

export default {
  data() {
    return {
      items: [],
      searchValue: "",
      liveSearchValue: "",
      searchInModules: true,
      options: [],
      tips: [],
    };
  },
  computed: {
    ...mapGetters([
      "currentUser",
      "version",
      "notifications",
      "unreadNotificationCount",
    ]),
    envParams() {
      return process.env;
    },
  },
  created() {
    Object.keys(modules).forEach((key) => {
      if (
        modules[key].path !== "" &&
        modules[key].path !== this.$route.fullPath &&
        this.$api.has(key)
      ) {
        this.items.push({
          ...modules[key],
          key: key,
        });
        this.options.push({
          ...modules[key],
          key: key,
        });
      }
    });
  },
  methods: {
    ...mapActions(["signout", "updateCurrentUser", "readNotifications"]),
    handleDropdown(command) {
      if (command === "logout") this.logout();
      else if (command === "settings") this.openPreferences();
      else if (command === "updates") this.openUpdates();
    },
    logout() {
      Emitter.emit("logout");
    },
    disableStyle(styleName, disabled) {
      let styles = document.styleSheets;
      let href = "";
      for (let i = 0; i < styles.length; i++) {
        href = styles[i].href.split("/");
        href = href[href.length - 1];
        if (href === styleName) {
          styles[i].disabled = disabled;
          break;
        }
      }
    },
    handleChangeSearch() {
      this.$router.push(this.searchValue);
      this.searchValue = "";
    },
    getSearchItems(query) {
      this.liveSearchValue = query;
      if (query !== "") {
        this.options = this.items.filter((item) => {
          return item.key.toLowerCase().indexOf(query.toLowerCase()) > -1;
        });
      } else {
        this.options = [];
      }
    },
    openNotifications() {
      Emitter.emit("openNotifications");
      this.readNotifications();
    },
    openUpdates() {
      Emitter.emit("openUpdates");
    },
    openPreferences() {
      Emitter.emit("openPreferences");
    },
    openDeveloperConsole() {
      Emitter.emit("openDeveloperConsole");
    },
  },
  watch: {},
};
</script>
<style>
.bg-dark .app-header-search .el-icon-search {
  color: #ddd !important;
}

.bg-dark .app-header-search .el-input__inner::placeholder {
  color: #ddd !important;
}
.bg-dark .app-header-search .el-input__inner {
  border: 1px solid #35383c !important;
  background-color: #1f2124 !important;
  color: #ddd !important;
}
.app-header-search .el-input__inner {
  background-color: #fff;
  border-radius: 100px;
  padding-left: 37px;
  width: 300px;
  transition: 0.3s;
  box-shadow: 0 0 6px -2px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(135, 150, 165, 0.1) !important;
  height: 36px;
}
.el-input__inner::placeholder {
  color: #666;
  font-weight: 400;
  font-size: 12px;
}
.app-header-search .el-icon-search {
  position: absolute;
  left: 15px;
  top: 11px;
  z-index: 2;
  color: #888 !important;
}
.app-header-search .el-input__inner:focus {
  width: 450px;
}
.app-header-search-popper .el-select-dropdown__item ion-icon {
  margin-right: 5px;
  font-size: 16px;
  line-height: 40px;
}
.app-header-search-popper {
  min-width: 450px;
}
.app-header-search-popper .el-select-dropdown__item.selected {
  font-weight: 400 !important;
}
.app-header-search {
  position: relative;
}
.app-search-text {
  flex: 1;
  height: 34px;
  line-height: 34px !important;
  display: inline-block;
  padding-left: 5px;
}
.app-search-icon {
  padding-top: 3px;
  width: auto;
  height: 34px;
  line-height: 34px;
  display: inline-block;
}
.app-header-search-popper .el-select-dropdown__item {
  display: flex !important;
}
</style>
