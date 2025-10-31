<template>
  <div class="min-h-screen flex flex-col items-center justify-center py-10">
    <div class="mx-auto md:w-96">
      <div class="flex p-1 rounded-xl bg-indigo-950 mb-10">
        <div
          @click="$router.push('/register')"
          v-for="(tab, key) in tabs"
          :key="key"
          class="flex flex-1 rounded-lg items-center cursor-pointer text-center text-sm h-10 justify-center border-b-2"
          :class="
            activeTab == key
              ? 'bg-indigo-500 border-indigo-900 '
              : 'border-transparent'
          "
        >
          <app-icon class="mr-2" :name="tab.icon"></app-icon>{{ tab.label }}
        </div>
      </div>
      <div>
        <h2
          class="text-3xl mb-4 mt-4 font-extrabold text-gray-900 dark:text-dark-50"
        >
          {{ $t("login") }}
        </h2>
      </div>

      <app-information v-model="loginErrors"></app-information>
      <div>
        <div class="w-full">
          <div>
            <div class="mt-4" @keyup.enter="submit()">
              <app-form-row :label="$t('view.user.email')">
                <el-input v-model="form.username"></el-input>
              </app-form-row>
              <app-form-row :label="$t('password')">
                <el-input
                  type="password"
                  v-model="form.password"
                  show-password
                ></el-input>
              </app-form-row>
            </div>
            <div class="flex px-1 items-center justify-between">
              <div class="flex items-center mb-2">
                <div class="pt-0">
                  <el-checkbox rel="remember-me" v-model="form.remember_me"
                    ><span
                      class="text-gray-900 dark:text-dark-100 capitalize"
                      >{{ $t("remember_me") }}</span
                    ></el-checkbox
                  >
                </div>
              </div>
              <div class="text-sm">
                <router-link
                  to="/forgot-password"
                  class="font-medium  hover:text-zinc-500 capitalize"
                >
                  {{ $t("forgot_password") }}
                </router-link>
              </div>
            </div>
            <div>
              <app-button
                size="lg"
                :disabled="this.form.username == '' || this.form.password == ''"
                class="w-full"
                :loading="loading"
                @click="submit()"
                >{{ $t("login") }}</app-button
              >
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <Alert v-model="checkEmailAlertVisible">
    <div class="flex">
      <div class="w-1/3">
        <app-svg class="w-full" src="/assets/img/svg/check-email.svg"></app-svg>
      </div>
      <div class="flex-1 pl-4 flex items-center">
        <div>
          <h1 class="font-bold text-xl mb-2">
            {{ $t("view.login.mail_sent") }}
          </h1>
          <p class="text-sm">
            {{ $t("view.login.mail_sent_description") }}
          </p>
          <!--<button class="rounded-full text-sm bg-red-700 text-white px-4 py-2 border-0 mt-5">Doğruma Bağlantısı Gönder</button>-->
        </div>
      </div>
    </div>
  </Alert>
  <Alert v-model="passwordChangedAlertVisible">
    <div class="flex">
      <div class="w-1/3">
        <app-svg class="w-full" src="/assets/img/svg/success.svg"></app-svg>
      </div>
      <div class="flex-1 pl-4 flex items-center">
        <div>
          <h1 class="font-bold text-xl mb-2">
            {{ $t("view.login.password_change_successful") }}
          </h1>
          <p class="text-sm">
            {{ $t("view.login.password_change_successful_description") }}
          </p>
        </div>
      </div>
    </div>
  </Alert>
  <Alert v-model="sendEmailAlertVisible">
    <div class="flex">
      <div class="w-1/3">
        <app-svg class="w-full" src="/assets/img/svg/check-email.svg"></app-svg>
      </div>
      <div class="flex-1 pl-4 flex items-center">
        <div>
          <h1 class="font-bold text-xl mb-2">
            {{ $t("view.login.email_confirmation_title") }}
          </h1>
          <p class="text-sm">
            {{ $t("view.login.email_confirmation_description") }}
          </p>
          <!--<button class="rounded-full text-sm bg-red-700 text-white px-4 py-2 border-0 mt-5">Doğruma Bağlantısı Gönder</button>-->
        </div>
      </div>
    </div>
  </Alert>
</template>

<script>
import { mapActions, mapGetters, mapMutations } from "vuex";
import Alert from "@/components/app/Alert.vue";
import Confirm from "@/components/app/Confirm.vue";

export default {
  components: {
    Alert,
    Confirm,
  },
  data() {
    return {
      tabs: {
        login: {
          icon: "sign-in",
          label: this.$t("login"),
        },
        register: {
          icon: "user-plus",
          label: this.$t("register"),
        },
      },
      activeTab: "login",
      env: process.env,
      Oauth: null,
      removeUserUsername: null,
      removeUserConfirmVisible: false,
      sendEmailAlertVisible: false,
      checkEmailAlertVisible: false,
      passwordChangedAlertVisible: false,
      newUser: true,
      recaptchaIsReady: false,
      recaptchaCheck: false,
      recaptchaToken: false,
      form: {
        username: "",
        password: "",
        remember_me: true,
        g_recaptcha_response: "1",
        has_tfa: false,
      },
      database: localStorage.getItem("database") || null,
      lastUsers: localStorage.getItem("lastUsers")
        ? JSON.parse(localStorage.getItem("lastUsers"))
        : [],
      activeUser: {
        username: "",
        first_name: "",
        last_name: "",
      },
    };
  },
  created() {
    if (this.$route.query.code) {
      this.auth();
    }
    let self = this;
    if (this.$route.query.check_email) {
      setTimeout(() => {
        self.checkEmailAlertVisible = true;
      }, 250);
    }
    if (this.$route.query.password_changed) {
      setTimeout(() => {
        self.passwordChangedAlertVisible = true;
      }, 250);
    }
    if (this.$route.query.warning) {
      this.warning = decodeURIComponent(
        escape(window.atob(this.$route.query.warning))
      );
    }
    if (this.lastUsers[0]) {
      this.activeUser = this.lastUsers[0];
      this.form.username = this.activeUser.username;
    }
  },
  computed: {
    ...mapGetters(["currentUser", "loading", "loginErrors"]),
  },

  methods: {
    ...mapActions(["login"]),
    ...mapMutations(["clearLoginErrors", "setLoading", "setUser"]),
    goRegister() {
      window.location.href = "/register";
    },
    setDatabase() {
      localStorage.setItem("database", this.database);
    },
    async recaptcha() {
      await this.$recaptchaLoaded();
      this.recaptchaIsReady = true;
      this.recaptchaToken = await this.$recaptcha("login");
      if (this.recaptchaToken) {
        this.recaptchaCheck = true;
        this.form.g_recaptcha_response = this.recaptchaToken;
        this.login(this.form);
      } else {
        this.recaptchaCheck = false;
        this.recaptchaToken = null;
      }
    },
    submit() {
      this.clearLoginErrors();
      this.recaptchaCheck = true;
      this.login(this.form);
      //this.recaptcha();
    },
    setActiveUser(user) {
      this.activeUser = user;
      this.form.username = user.username;
      this.form.password = "";
    },
    confirmRemoveUser(username) {
      this.removeUserUsername = username;
      this.removeUserConfirmVisible = true;
    },
    removeUser() {
      let cacheIndex = this.lastUsers.findIndex(
        (item) => item.username === this.removeUserUsername
      );
      if (cacheIndex != -1) {
        this.lastUsers.splice(cacheIndex, 1);
        localStorage.setItem("lastUsers", JSON.stringify(this.lastUsers));
      }
    },
    onReady() {
      this.recaptchaIsReady = true;
    },
    auth(provider, rsp) {
      this.setLoading(true);
      this.$api.post(
        "social-login/" + provider,
        rsp,
        (response) => {
          let self = this;
          setTimeout(() => {
            let user = response.data.data;
            user.settings = JSON.parse(user.settings);
            self.setUser(user);
            self.setLoading(false);
            window.location = "/";
          }, 250);
        },
        () => {
          this.setLoading(true);
        }
      );
    },
  },
  watch: {
    currentUser(val) {
      setTimeout(() => {
        window.location = "/";
      }, 200);
    },
  },
};
</script>
