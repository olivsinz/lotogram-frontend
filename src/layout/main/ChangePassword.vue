<template>
  <Layout>
    <div class="min-h-full flex">
      <div
        class="flex-1 flex items-center justify-right py-12 px-4 sm:px-6 lg:px-20 xl:px-24">
        <div class="mx-auto w-96">
          <div class="mb-10">
            <h2 class="text-3xl font-extrabold text-gray-900 dark:text-dark-50">
              {{ $t("view.changepassword.title") }}
            </h2>
            <p class="text-gray-700 text-sm mt-2">
              {{ $t("view.changepassword.description") }}
            </p>
          </div>

          <div class="mt-8" @keyup.enter="changePassword()">
            <div class="mb-4">
              <app-information v-model="errors"></app-information>
            </div>
            <div v-if="$route.query.token">
              <app-form-row
                :label="$t('view.changepassword.newmail')"
                v-if="emailRequired">
                <el-input
                  v-model="form.email"
                  :placeholder="
                    $t('view.changepassword.newmail_again')
                  "></el-input>
              </app-form-row>
              <app-form-row :label="$t('view.changepassword.newpassword')">
                <app-form-password-input
                  @generate="handleChangePassword"
                  v-model="form.password"></app-form-password-input>
              </app-form-row>
              <app-form-row
                :label="$t('view.changepassword.newpassword_again')">
                <el-input
                  v-model="form.password_repeat"
                  :placeholder="$t('view.changepassword.newpassword_again')"
                  type="password"
                  maxlength="16"
                  show-password></el-input>
              </app-form-row>
              <div class="mt-8">
                <app-button
                  :rounded="true"
                  :disabled="loading"
                  :fulled="true"
                  size="lg"
                  @click="changePassword()"
                  >{{
                    $t("view.changepassword.newpassword_change_button")
                  }}</app-button
                >
              </div>
            </div>
            <div v-else @keyup.enter="changePasswordRequired">
              <app-form-row :label="$t('view.changepassword.current_password')">
                <el-input
                  v-model="changePasswordForm.password"
                  show-password
                  :placeholder="$t('view.changepassword.current_password')"
                  type="password"
                  maxlength="16"></el-input>
              </app-form-row>
              <app-form-row :label="$t('view.changepassword.newpassword')">
                <app-form-password-input
                  @generate="handleChangePassword"
                  v-model="
                    changePasswordForm.new_password
                  "></app-form-password-input>
              </app-form-row>
              <app-form-row
                :label="$t('view.changepassword.newpassword_again')">
                <el-input
                  v-model="changePasswordForm.new_password_repeat"
                  :placeholder="$t('view.changepassword.newpassword_again')"
                  type="password"
                  show-password
                  maxlength="16"></el-input>
              </app-form-row>
              <div class="mt-8">
                <app-button
                  :rounded="true"
                  size="lg"
                  :disabled="loading"
                  :fulled="true"
                  @click="changePasswordRequired()"
                  >{{
                    $t("view.changepassword.newpassword_update_button")
                  }}</app-button
                >
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        class="hidden items-center rounded-2xl lg:flex px-24 relative w-0 flex-1 bg-indigo-600">
        <div class="w-medium w-2/3">
          <h1 class="mb-6 text-4xl font-extrabold text-indigo-100">
            {{ $t("view.changepassword.updatepassword_title") }}
          </h1>
          <p class="mb-8 text-indigo-200">
            {{ $t("view.changepassword.updatepassword_description") }}
          </p>
          <app-button :rounded="true" color="default" @click="logout" size="lg">
            {{ $t("view.changepassword.updatepassword_cancel_button") }}
          </app-button>
        </div>
      </div>
    </div>
  </Layout>
</template>
<script>
import { mapActions, mapGetters } from "vuex";
import Layout from "@/layout/main/index.vue";

export default {
  components: {
    Layout,
  },
  data() {
    return {
      errors: [],
      emailRequired: false,
      loading: false,
      form: {
        token: "",
        password_repeat: "",
        password: "",
        email: "",
      },
      changePasswordForm: {
        password: "",
        new_password: "",
        new_password_repeat: "",
      },
    };
  },
  computed: {
    ...mapGetters(["currentUser"]),
  },
  created() {
    if (
      (this.$route.query.email && window.atob(this.$route.query.email)) ||
      localStorage.getItem("user")
    )
      this.form.email = localStorage.getItem("user")
        ? this.currentUser.email
        : window.atob(this.$route.query.email);
    else {
      this.emailRequired = true;
    }
    this.form.token = this.$route.query.token;
  },
  methods: {
    ...mapActions(["updateCurrentUser"]),
    handleChangePassword(value) {
      this.form.password_repeat = value;
    },
    logout() {
      localStorage.removeItem("user");
      setTimeout(() => {
        window.location.href = "/";
      }, 250);
    },
    changePasswordRequired() {
      this.loading = true;
      this.$api.patch(
        "me/change-password",
        this.changePasswordForm,
        (response) => {
          this.loading = false;
          if (!this.$route.query.token) {
            this.currentUser.password_change_required = false;
            this.updateCurrentUser({ sync: false });
          }
          setTimeout(() => {
            window.location.href = "/";
          }, 250);
        },
        (code, errors) => {
          this.loading = false;
          this.errors = errors;
        }
      );
    },
    changePassword() {
      this.loading = true;
      this.$api.post(
        "reset-password",
        this.form,
        (response) => {
          this.loading = false;
          if (!this.$route.query.token) {
            this.currentUser.password_change_required = false;
            this.updateCurrentUser();
          }
          this.$router.push("/login?password_changed=true");
        },
        (code, errors) => {
          this.loading = false;
          this.errors = errors;
        }
      );
    },
  },
};
</script>
<style>
.last-user.active {
  border: 1px solid #4298ff;
  background: #fff !important;
}

.last-user {
  border: 1px solid #eaeaea;
  border-radius: 4px;
  padding: 10px 15px;
  margin-bottom: 10px;
  margin-top: 10px;
  background: #fff !important;
}

.home-form {
  margin-top: calc(50vh - 275px);
  width: 320px;
  margin-right: 80px;
}

.comment-form {
  margin-top: calc(50vh - 110px);
  width: 80%;
  margin-left: 80px;
}

.comment-form .btn-white {
  border: 1px solid #fff;
  background: transparent !important;
  padding: 12px 20px;
  font-weight: 700;
}

.btn-full.btn-primary {
  padding: 12px 20px;
  width: 100%;
}
</style>
