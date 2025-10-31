<template>
  <div class="min-h-screen flex items-center justify-center">
    <app-card>
      <div class="mx-auto w-96">
        <div>
          <h2
            class="text-3xl font-extrabold text-gray-900 dark:text-dark-50 mb-10"
          >
            {{ $t("view.verification.title") }}
          </h2>
        </div>
        <div
          v-if="!this.$route.query.guarded"
          @click="logout"
          class="border-2 border-gray-100 px-4 py-3 rounded-xl mt-4 cursor-pointer flex items-center"
        >
          <div class="pr-3">
            <ArrowSmLeftIcon
              class="w-8 h-8 text-gray-500 dark:text-dark-400"
            ></ArrowSmLeftIcon>
          </div>
          <div>
            <h6 class="mb-0 font-semibold">
              {{ $t("view.verification.turnback_button") }}
            </h6>
            <span class="text-xs block text-gray-600 dark:text-dark-300">{{
              $t("view.verification.logout_button")
            }}</span>
          </div>
        </div>
        <div class="mt-8" @keyup.enter="send()">
          <div class="mb-4">
            <app-information v-model="loginErrors"></app-information>
            <app-information v-model="errors"></app-information>
          </div>
          <app-form-row
            :label="$t('view.verification.verification_code')"
            :description="
              types[
                $api.getEnumByID('t_f_a_method', currentUser.tfa_method).key
              ].description
            "
          >
            <el-input :maxlength="6" v-model="form.secret"></el-input>
          </app-form-row>

          <div class="mt-8">
            <template v-if="this.$route.query.guarded">
              <app-button
                :rounded="true"
                :loading="loading"
                size="lg"
                color="primary"
                class="w-full"
                @click="verify()"
                suffix-icon="sign-in"
              >
                {{ $t("verify") }}
              </app-button>
              <app-button
                :loading="loading"
                size="lg"
                color="default"
                class="w-full mt-4"
                @click="$router.back()"
                suffix-icon="sign-out"
              >
                {{ $t("turn_back") }}
              </app-button>
            </template>
            <template v-else>
              <app-button
                :loading="loading"
                size="lg"
                color="primary"
                class="w-full"
                @click="send()"
                suffix-icon="sign-in"
              >
                {{ $t("login") }}
              </app-button>
              <app-button
                :loading="loading"
                size="lg"
                color="default"
                class="w-full mt-4"
                @click="logout()"
                suffix-icon="sign-out"
              >
                {{ $t("cancel_logout") }}
              </app-button>
            </template>
          </div>
        </div>
      </div>
    </app-card>
  </div>
</template>

<script>
import { mapActions, mapGetters, mapMutations } from "vuex";
import { ArrowSmLeftIcon } from "@heroicons/vue/outline";

export default {
  components: {
    ArrowSmLeftIcon,
  },
  data() {
    return {
      errors: [],
      form: {
        secret: "",
        has_tfa: true,
        remember_me: true,
      },
      types: {
        mail: {
          icon: "envelope",
          title: this.$t("view.verification.mail_verification_title"),
          description: this.$t(
            "view.verification.mail_verification_description"
          ),
        },
        authenticator: {
          icon: "qrcode",
          title: this.$t("view.verification.authenticator_verification_title"),
          description: this.$t(
            "view.verification.authenticator_verification_description"
          ),
        },
      },
      mailClient: null,
      mailClients: {
        gmail: {
          icon: "google",
          name: "Gmail",
          href: "https://mail.google.com",
        },
        outlook: {
          icon: "microsoft",
          name: "Outlook",
          href: "https://outlook.live.com/",
        },
        hotmail: {
          icon: "microsoft",
          name: "Hotmail",
          href: "https://outlook.live.com/",
        },
        yandex: {
          icon: "yandex-international",
          name: "Yandex",
          href: "https://mail.yandex.com",
        },
      },
    };
  },
  created() {
    this.getMailClient();
  },
  computed: {
    ...mapGetters(["currentUser", "loading", "loginErrors"]),
    tfaProvider() {
      return this.$route.query.guarded
        ? "authenticator"
        : this.currentUser.tfa_method;
    },
  },
  methods: {
    ...mapActions(["login"]),
    getMailClient() {
      return null;
      let parts = this.currentUser.email.split("@");
      this.mailClient = parts[1] ? parts[1].split(".")[0] : null;
    },
    verify() {
      this.$api.post(
        "me/tfa-session",
        this.form,
        (response) => {
          this.$router.back();
          this.errors = [];
        },
        (code, errors) => {
          this.errors = errors;
        }
      );
    },
    send() {
      this.login(this.form);
    },
    logout() {
      localStorage.removeItem("user");
      window.location = "/";
    },
  },
  watch: {
    currentUser: {
      deep: true,
      handler() {
        setTimeout(() => {
          window.location = "/";
        }, 200);
      },
    },
  },
};
</script>
