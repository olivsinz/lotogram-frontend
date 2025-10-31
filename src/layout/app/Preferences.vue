<template>
  <Modal class="app-permissions" v-model="visible">
    <template #header>
      <app-info
        v-if="tfaRequired"
        icon="triangle-exclamation"
        color="warning"
        :title="$t('tfa_required')"
        :description="$t('tfa_required_description')"
      >
      </app-info>
    </template>
    <div class="h-full">
      <div class="flex h-full relative">
        <div
          class="md:w-56 w-full md:block h-full pt-12 md:px-6 px-2 bg-gray-50 dark:bg-dark-900 overflow-y-auto pb-6 border-gray-100"
          :class="!$route.query.tab ? 'block' : 'hidden'"
        >
          <Menu v-model="activeMenu" :menu="menu"></Menu>
        </div>
        <div
          ref="preferencesScroll"
          class="flex-1 md:block h-full overflow-auto"
          :class="!$route.query.tab ? 'hidden' : 'block'"
        >
          <div class="columns-auto px-3 sm:px-6">
            <Header
              :title="$t('component.preferences.' + activeMenu)"
              :description="
                $t('component.preferences.' + activeMenu + '_description')
              "
              :image="'/assets/img/svg/settings-' + activeMenu + '.svg'"
            >
              <div class="md:hidden block">
                <app-title
                  class="md:hidden block"
                  :with-back="$route.query.tab"
                  @back="$router.push($route.path)"
                ></app-title>
              </div>
            </Header>
            <Account
              v-if="activeMenu === 'account'"
              :user-info="userInfo"
            ></Account>
            <Location
              v-else-if="activeMenu === 'location'"
              :user-info="userInfo"
              @update-info="handleUserUpdate"
            ></Location>
            <Favorites
              v-else-if="activeMenu === 'favorites' && type === 'admin'"
            ></Favorites>
            <Permissions
              v-else-if="activeMenu === 'permission' && type === 'admin'"
            ></Permissions>
          </div>
        </div>
      </div>
    </div>
  </Modal>
</template>
<script>
import Emitter from "@/utils/Emitter";
import Modal from "./../../components/app/Modal";
import Menu from "./preferences/Menu.vue";
import Header from "./preferences/Header.vue";
import Account from "./preferences/Account.vue";
import Location from "./preferences/Location.vue";
import Favorites from "./preferences/Favorites.vue";
import Permissions from "./preferences/Permissions.vue";

export default {
  components: {
    Modal,
    Menu,
    Header,
    Account,
    Location,
    Favorites,
    Permissions,
  },
  data() {
    return {
      tfaRequired: false,
      visible: false,
      userInfo: {},
      defaultMenu: [
        {
          key: "account_group",
          icon: "",
          children: [
            // if we need to make any item is for admin only, we have to add  forAdmin: true to the Object
            { key: "account", icon: "user" },
            { key: "location", icon: "map-marker-alt" },
            { key: "permission", icon: "lock", forAdmin: true },
            { key: "notification", icon: "bell" },
            { key: "favorites", icon: "star", forAdmin: true },
          ],
        },
      ],
      menu: [],
      activeMenu: "account",
      type: "admin",
    };
  },
  created() {
    this.menu = JSON.parse(JSON.stringify(this.defaultMenu));
    // Listens
    Emitter.on(
      "openPreferences",
      ({ activeMenu, type, userInfo, tfaRequired } = {}) => {
        this.visible = true;
        this.activeMenu = activeMenu || "account";
        this.type = type || "admin";
        if (tfaRequired) {
          this.tfaRequired = true;
          this.$nextTick(() => {
            this.$refs.preferencesScroll.style.scrollBehavior = "smooth";
            this.$refs.preferencesScroll.scrollTop =
              this.$refs.preferencesScroll.scrollHeight;
          });
        }
        this.userInfo = userInfo ? userInfo : {};
      }
    );
    Emitter.on("closePreferences", () => {
      this.visible = false;
    });
    Emitter.on("twoFactorActivated", () => {
      this.tfaRequired = false;
    });
  },
  beforeUnmount() {
    Emitter.off("openPreferences");
    Emitter.off("closePreferences");
    Emitter.off("twoFactorActivated");
  },
  watch: {
    type(value) {
      if (value === "admin") {
        this.handleTypeAdmin();
      } else if (value === "user") {
        this.handleTypeUser();
      }
    },
  },
  methods: {
    handleTypeAdmin() {
      this.updateMenu();
    },
    handleTypeUser() {
      this.updateMenu();
    },
    updateMenu() {
      // if the type is admin, we need to pass all the menu object
      if (this.type === "admin") {
        this.menu = JSON.parse(JSON.stringify(this.defaultMenu));
      } else if (this.type === "user") {
        // but if type is user, we need to remove any item has the key (forAdmin)
        let filteredMenu = JSON.parse(JSON.stringify(this.defaultMenu));
        Object.keys(filteredMenu).map((mainItem) => {
          if (filteredMenu[mainItem].forAdmin) {
            filteredMenu.splice(+mainItem);
          } else {
            filteredMenu[mainItem].children = filteredMenu[
              mainItem
            ].children.filter((item) => !item.forAdmin);
          }
        });
        this.menu = JSON.parse(JSON.stringify(filteredMenu));
      }
    },
    handleUserUpdate(userInfo) {
      // @todo: check the API when it's ready and test it
      let data = JSON.parse(JSON.stringify(userInfo));
      this.$api.put("users/" + userInfo.id, data, (response) => {
        this.$message.success(this.$t("saved"));
      });
    },
  },
};
</script>
<style>
.app-permissions .bg-gray-50 .el-input .el-input__inner {
  @apply bg-white dark:bg-dark-900 border border-gray-100 focus:bg-white focus:border-indigo-500 !important;
}

@media only screen and (max-width: 640px) {
  .modal-large .modal-body {
    @apply !h-screen !w-screen;
  }
}
</style>
