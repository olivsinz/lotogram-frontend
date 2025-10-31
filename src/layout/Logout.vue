<template>
  <div>
    <Confirm
      v-model="timeoutModalVisible"
      icon="sign-out-alt"
      confirm-button-icon="sign-out-alt"
      :confirm-button-text="$t('logout')"
      :title="$t('layout.logout.title')"
      @confirm="logout($t('layout.logout.timeout_message'))"
      :description="$t('layout.logout.description')"
    ></Confirm>
  </div>
</template>
<script>
import Emitter from "@/utils/Emitter";
import { mapActions, mapGetters } from "vuex";
import Confirm from "./../components/app/Confirm.vue";

export default {
  props: {
    visible: {
      required: false,
      default: false,
    },
  },
  components: {
    Confirm,
  },
  data() {
    return {
      timeoutModalVisible: false,
      loading: {
        sip: true,
        logout: true,
        socket: true,
      },
    };
  },
  created() {
    Emitter.on("logout", (data) => {
      this.logout(data);
    });
    Emitter.on("timeout", () => {
      this.timeoutModalVisible = true;
    });
  },
  beforeUnmount() {
    Emitter.off("logout");
  },
  computed: {
    ...mapGetters(["currentUser"]),
  },
  methods: {
    ...mapActions(["signout"]),
    forceLogout(warning = false) {
      //this.disconnectSocket();
      if (!this.currentUser?.settings) {
        return false;
      }
      let query = "";
      if (warning)
        query =
          "?warning=" + window.btoa(unescape(encodeURIComponent(warning)));
      this.clear();
      Emitter.off("logout");
      window.location.href = "/login" + query;
    },
    logout(type = null) {
      this.forceLogout(type);
    },
    clear() {
      localStorage.removeItem("user");
      localStorage.removeItem("enums");
      localStorage.removeItem("notifications");
      /*document
        .getElementsByTagName("html")[0]
        .style.setProperty("--primary-color", "#007aff");
      document.getElementsByTagName("html")[0].style.zoom = "unset";
      document.getElementById("dark").disabled = true;
      document.getElementsByTagName("body")[0].classList.remove("bg-dark");*/
    },
  },
  watch: {},
};
</script>