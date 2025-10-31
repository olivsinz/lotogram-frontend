import { mapActions, mapGetters } from "vuex";
import { addedDiff } from "deep-object-diff";
import { currentUser } from "@/constans/config";

import Logout from "./../layout/Logout";
import Connect from "./../layout/Connect";
import Loading from "./../layout/Loading";
import Notifications from "./../layout/Notifications";
import Permission from "./../layout/Permission";
import DeveloperConsole from "./../layout/DeveloperConsole";

const get = require("lodash.get");

export default {
  components: {
    Logout,
    Connect,
    Loading,
    Notifications,
    Permission,
    DeveloperConsole,
  },
  data() {
    return {
      show: false,
      connected: false,
    };
  },
  computed: {
    ...mapGetters(["currentUser"]),
  },
  created() {
    setTimeout(() => {
      this.show = true;
    }, 250);
    this.checkAndUpdateUserSettings();
  },
  methods: {
    ...mapActions(["updateCurrentUser"]),
    checkAndUpdateUserSettings() {
      if (!this.currentUser) {
        this.connected = true;
        return;
      }
      let currentUserSettings = this.currentUser?.settings
        ? this.currentUser.settings
        : {};
      let defaultUserSettings = currentUser?.settings;
      let settingsDiff = addedDiff(currentUserSettings, defaultUserSettings);
      if (settingsDiff && Object.keys(settingsDiff).length > 0) {
        Object.keys(defaultUserSettings).forEach((key) => {
          if (typeof defaultUserSettings[key] === "object") {
            Object.keys(defaultUserSettings[key]).forEach((subKey) => {
              defaultUserSettings[key][subKey] =
                defaultUserSettings[key][subKey];
            });
          } else {
            defaultUserSettings[key] = defaultUserSettings[key];
          }
        });
        this.currentUser.settings = {
          ...this.currentUser.settings,
          ...defaultUserSettings,
        };
        this.updateCurrentUser({
          sync: true,
          success: () => {
            this.connected = true;
            this.setLang();
          },
        });
      } else {
        this.connected = true;
      }
    },
    setLang() {
      this.$i18n.locale = this.currentUser.language;
    },
  },
};
