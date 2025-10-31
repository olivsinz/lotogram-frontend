<template>
  <div class="min-h-screen flex flex-col items-center justify-center py-10">
    <div class="mx-auto md:w-96">
      <div
        @click="$router.push('/login')"
        class="mb-10 cursor-pointer flex items-center"
      >
        <div class="pr-3">
          <ArrowSmLeftIcon
            class="w-8 h-8 text-gray-500 dark:text-dark-400"
          ></ArrowSmLeftIcon>
        </div>
        <div>
          <h6 class="mb-0 font-semibold">
            {{ $t("view.forgotpassword.turnback_button") }}
          </h6>
          <span class="text-xs block text-gray-600 dark:text-dark-300">{{
            $t("view.forgotpassword.turnback_button_description")
          }}</span>
        </div>
      </div>
      <div>
        <h2
          class="text-3xl mb-10 font-extrabold text-gray-900 dark:text-dark-50"
        >
          {{ $t("view.forgotpassword.title") }}
        </h2>
      </div>
      <div class="mt-8" @keyup.enter="send()">
        <div class="mb-4">
          <app-information v-model="errors"></app-information>
        </div>
        <app-form-row
          :label="$t('view.forgotpassword.mail')"
          :description="$t('view.forgotpassword.description')"
        >
          <el-input v-model="form.email"></el-input>
        </app-form-row>

        <div class="mt-8">
          <app-button
            :rounded="true"
            size="lg"
            color="primary"
            class="w-full"
            @click="send()"
            >{{ $t("view.forgotpassword.password_reset_button") }}</app-button
          >
        </div>
        <form action="#" method="POST" class="space-y-6"></form>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters, mapMutations } from "vuex";
import { ArrowSmLeftIcon } from "@heroicons/vue/outline";
import Layout from "@/layout/main/index.vue";

export default {
  components: {
    ArrowSmLeftIcon,
    Layout,
  },
  data() {
    return {
      errors: null,
      recaptchaToken: null,
      recaptchaCheck: false,
      form: {
        email: "",
        g_recaptcha_response: "",
      },
    };
  },
  created() {},
  computed: {},
  methods: {
    submit() {
      this.recaptcha();
    },
    async recaptcha() {
      await this.$recaptchaLoaded();
      this.recaptchaToken = await this.$recaptcha("login");
      if (this.recaptchaToken) {
        this.recaptchaCheck = true;
        this.form.g_recaptcha_response = this.recaptchaToken;
        this.send(this.form);
      } else {
        this.recaptchaCheck = false;
        this.recaptchaToken = null;
      }
    },
    send() {
      this.$api.post(
        "forgot-password",
        this.form,
        (response) => {
          this.errors = [];
          this.$router.push("/login?check_email=true");
        },
        (code, errors) => {
          this.errors = errors;
        }
      );
    },
  },
  watch: {},
};
</script>
