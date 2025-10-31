<template>
  <div class="min-h-screen flex flex-col items-center justify-center py-10">
    <div class="mx-auto md:w-96">
      <div>
        <h2
          class="text-3xl font-extrabold text-gray-900 dark:text-dark-50 mb-10"
        >
          {{ $t("view.email_verification.title") }}
        </h2>
      </div>
      <div @keyup.enter="send()">
        <div class="mb-4">
          <app-information v-model="errors"></app-information>
        </div>
        <div>
          <app-form-row
            :label="$t('view.email_verification.verification_code')"
            :description="
              $t('view.email_verification.verification_code_description')
            "
          >
            <el-input :maxlength="8" v-model="form.secret">
              <template #suffix>
                <div
                  @click="sendVerification"
                  class="h-10 flex text-xs gap-2 mr-2 items-center text-indigo-500 font-medium"
                  :class="
                    counter == 0 ? 'opacity-100 cursor-pointer' : 'opacity-50'
                  "
                >
                  <div class="w-auto">
                    {{ $t("view.email_verification.resend") }}
                  </div>
                  <div class="w-auto" v-if="counter != 0">({{ counter }})</div>
                </div>
              </template>
            </el-input>
          </app-form-row>
          <app-button
            :rounded="true"
            :loading="loading"
            :fulled="true"
            size="lg"
            color="primary"
            @click="emailVerification(true)"
            suffix-icon="sign-in"
          >
            {{ $t("verify") }}
          </app-button>
        </div>
      </div>
      <app-button
        :rounded="true"
        size="lg"
        :fulled="true"
        color="default"
        class="mt-4"
        @click="logout()"
        suffix-icon="sign-out"
      >
        {{ $t("logout") }}
      </app-button>
    </div>
  </div>
</template>

<script>
import Layout from "@/layout/main/index.vue";
import { mapActions, mapGetters } from "vuex";
import Emitter from "../../utils/Emitter";

export default {
  components: {
    Layout,
  },
  data() {
    return {
      verified: false,
      errors: [],
      form: {
        secret: null,
      },
      loading: false,
      verificationInterval: null,
      counter: 0,
    };
  },
  created() {
    this.$nextTick(() => {
      this.listenEvents();
      if (this.$route.query.api_token) {
        this.emailVerification();
      }
      if (this.$route.query.send) {
        this.loading = true;
        this.sendVerification();
        this.loading = false;
      }
    });
  },
  computed: {
    ...mapGetters(["currentUser"]),
  },
  beforeUnmount() {
    Emitter.off("emailActivated", this.handleEmailActivated);
  },
  methods: {
    ...mapActions(["updateCurrentUser"]),
    logout() {
      localStorage.removeItem("user");
      localStorage.removeItem("uncompletedJobs");
      window.location.href = "/";
    },
    listenEvents() {
      Emitter.on("emailActivated", this.handleEmailActivated);
    },
    setVerificationInterval(counter = null) {
      this.counter = counter || 60;
      this.verificationInterval = setInterval(() => {
        this.counter--;
        if (this.counter === 0) {
          clearInterval(this.verificationInterval);
        }
      }, 1000);
    },
    handleEmailActivated() {
      if (this.$api.user()) {
        this.currentUser.email_verified_at = new Date();
        this.updateCurrentUser({ sync: false });
        setTimeout(() => {
          window.location.href = "/";
        }, 500);
      } else {
        window.location.href = "/login";
      }
    },
    emailVerification() {
      this.loading = true;
      this.$api.post(
        "me/email-verification",
        {
          email: this.$route.query.email
            ? this.$route.query.email
            : this.currentUser.email,
          secret: this.form.secret || this.$route.query.code || null,
        },
        (response) => {
          this.loading = false;
          this.errors = [];
        },
        (code, errors) => {
          this.loading = false;
          this.errors = errors;
        }
      );
    },
    sendVerification() {
      if (this.counter != 0) return false;
      this.$api.post(
        "me/email-verification/send",
        {
          email: this.currentUser.email,
          api_token: this.currentUser.api_token,
        },
        (response) => {
          this.loading = false;
          this.setVerificationInterval();
          this.$message.success(
            this.$t("layout.connect.email_verification_sent")
          );
          this.errors = [];
        },
        (code, errors) => {
          this.loading = false;
          let expire = errors.find((item) => item.key == "expire_time");
          let emailActivationExist = errors.find(
            (item) => item.key == "email_activation_exist"
          );
          if (emailActivationExist) {
            window.location.href = "/";
          }
          this.setVerificationInterval(expire ? expire.message : null);
          if (!expire && !emailActivationExist) this.errors = errors;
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
  watch: {},
};
</script>
