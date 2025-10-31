<template>
  <div class="min-h-screen flex items-center justify-center py-10">
    <div class="mx-auto md:w-96 w-full">
      <div class="flex p-1 rounded-xl bg-indigo-950 mb-10">
        <div
          @click="$router.push('/login')"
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
          {{ $t("register") }}
        </h2>
      </div>

      <app-information v-model="errors"></app-information>
      <div>
        <div>
          <div class="mt-4" @keyup.enter="recaptcha">
            <app-form-row :label="$t('view.register.first_name')">
              <el-input v-model="form.first_name"></el-input>
            </app-form-row>
            <app-form-row :label="$t('view.register.last_name')">
              <el-input v-model="form.last_name"></el-input>
            </app-form-row>
            <app-form-row
              :label="$t('view.register.username')"
              :description="$t('view.register.username_description')"
            >
              <el-input v-model="form.username"></el-input>
            </app-form-row>
            <app-form-row :label="$t('view.register.email')">
              <el-input v-model="form.email"></el-input>
            </app-form-row>
            <app-form-row :label="$t('view.register.password')">
              <app-form-password-input
                @generate="handleChangePassword"
                v-model="form.password"
              ></app-form-password-input>
            </app-form-row>
            <app-form-row :label="$t('view.register.password_repeat')">
              <el-input
                type="password"
                show-password
                v-model="form.password_confirmation"
              ></el-input>
            </app-form-row>
            <div class="mt-8">
              <app-button
                :rounded="true"
                size="lg"
                :disabled="loading"
                :fulled="true"
                @click="register()"
              >
                {{ $t("register") }}
              </app-button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { mapActions, mapGetters, mapMutations } from "vuex";
import Layout from "@/layout/main/index.vue";

export default {
  components: {
    Layout,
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
      activeTab: "register",
      errors: [],
      loading: false,
      form: {
        name: "",
        password_confirmation: "",
        password: "",
        email: "",
        phone: "",
        g_recaptcha_response: "1",
      },
    };
  },
  computed: {
    ...mapGetters(["currentUser"]),
  },
  created() {},
  methods: {
    ...mapActions(["updateCurrentUser"]),
    ...mapMutations(["setLoading", "setUser"]),
    async recaptcha() {
      await this.$recaptchaLoaded();
      this.recaptchaToken = await this.$recaptcha("login");
      if (this.recaptchaToken) {
        this.recaptchaCheck = true;
        this.form.g_recaptcha_response = this.recaptchaToken;
        this.register();
      } else {
        this.recaptchaCheck = false;
        this.recaptchaToken = null;
      }
    },
    register() {
      this.setLoading(true);
      this.$api.post(
        "register",
        this.form,
        (response) => {
          this.errors = [];
          let user = response.data.data;
          this.$api.remember(user);
          this.setUser(user);
          this.setLoading(false);
          window.location = "/email-verification";
        },
        (code, errors) => {
          this.setLoading(false);
          this.errors = errors;
          window.scrollTo(0, 0);
        }
      );
    },
    handleChangePassword(value) {
      this.form.password_confirmation = value;
    },
  },
};
</script>
