<template>
  <app-module>
    <app-module-main>
      <app-module-header></app-module-header>
      <app-module-body>
        <div class="flex flex-col border-b border-zinc-800 pb-10">
          <div
            class="rounded-lg bg-red-950 p-5 flex space-x-5 mb-8"
            v-if="
              !currentUser.birth_date ||
              !currentUser.national_id ||
              !currentUser.phone
            "
          >
            <div class="w-auto text-red-500">
              <app-icon name="brake-warning" class="text-2xl"></app-icon>
            </div>
            <div class="flex-1">
              <div class="flex flex-col space-y-2">
                <h2 class="font-bold text-lg">
                  {{ $t("view.security.required_for_withdraw_title") }}
                </h2>
                <small>{{
                  $t("view.security.required_for_withdraw_description")
                }}</small>
                <span
                  @click="accountInformationVisible = true"
                  class="underline font-medium cursor-pointer text-sm"
                  >{{ $t("view.security.change_account_information") }}</span
                >
              </div>
            </div>
          </div>
          <div
            class="rounded-lg flex items-center justify-center h-16 w-16 font-thin text-xl bg-gradient-to-br from-zinc-800 to-zinc-900"
          >
            {{ profileDetailForm.first_name[0] }}
          </div>
          <div
            class="flex flex-col md:flex-row md:space-x-5 space-y-5 mt-4 items-center"
          >
            <div class="flex-1 w-full md:w-auto">
              <h2 class="font-bold text-3xl">
                {{ profileDetailForm.first_name }}
                {{ profileDetailForm.last_name }}
              </h2>
              <div
                class="text-xs text-gray-600 dark:text-dark-300 font-normal flex flex-col"
              >
                <app-badge
                  type="text"
                  prefix-icon="envelope"
                  :label="profileDetailForm.email"
                ></app-badge>
              </div>
            </div>
            <div class="md:w-auto w-full">
              <app-button
                size="lg"
                :fulled="true"
                @click="accountInformationVisible = true"
                prefix-icon="edit"
                color="default"
                >{{
                  $t("view.security.change_account_information")
                }}</app-button
              >
            </div>
          </div>
        </div>
        <Modal size="small" v-model="accountInformationVisible">
          <template #header>
            <div class="p-5">
              <app-title
                icon="user"
                :description="
                  $t('view.security.change_information_description')
                "
              >
                {{ $t("view.security.change_information") }}
              </app-title>
            </div>
          </template>
          <div class="p-5">
            <app-form-row :label="$t('view.security.first_name')">
              <el-input v-model="profileDetailForm.first_name"></el-input>
            </app-form-row>
            <app-form-row :label="$t('view.security.last_name')">
              <el-input v-model="profileDetailForm.last_name"></el-input>
            </app-form-row>
            <app-form-row :label="$t('view.security.email')">
              <el-input v-model="profileDetailForm.email"></el-input>
            </app-form-row>
            <app-divider class="my-5">{{
              $t("view.security.other_details")
            }}</app-divider>
            <app-form-row :label="$t('view.security.phone')">
              <app-phone-input
                v-model="profileDetailForm.phone"
              ></app-phone-input>
            </app-form-row>
            <app-form-row :label="$t('view.security.national_id')">
              <el-input v-model="profileDetailForm.national_id"></el-input>
            </app-form-row>
            <app-form-row :label="$t('view.security.birth_date')">
              <app-birthdate-input
                v-model="profileDetailForm.birth_date"
              ></app-birthdate-input>
            </app-form-row>
          </div>
          <template #footer>
            <div class="p-5">
              <app-button
                color="primary"
                :fulled="true"
                @click="updateProfileDetails"
                :disabled="loading"
              >
                {{ $t("save") }}
              </app-button>
            </div>
            <app-information
              v-model="userErrors"
              @close="clearUserErrors()"
            ></app-information>
          </template>
        </Modal>

        <div class="flex flex-col border-b border-zinc-800 pb-10 mt-10">
          <div
            class="rounded-lg flex items-center justify-center h-16 w-16 font-thin text-xl bg-gradient-to-br from-orange-800 to-orange-900"
          >
            <app-icon name="key"></app-icon>
          </div>
          <div
            class="flex flex-col md:flex-row md:space-x-5 space-y-5 mt-4 items-center"
          >
            <div class="flex-1">
              <h2 class="font-bold text-3xl mb-3">
                {{ $t("view.security.change_password_title") }}
              </h2>
              <div class="text-sm">
                {{ $t("view.security.change_password_description") }}
              </div>
            </div>
            <div class="md:w-auto w-full">
              <app-button
                size="lg"
                :fulled="true"
                @click="changePasswordVisible = true"
                prefix-icon="key"
                color="default"
                >{{ $t("view.security.change_password") }}</app-button
              >
            </div>
          </div>
        </div>

        <Modal size="small" v-model="changePasswordVisible">
          <template #header>
            <div class="p-5">
              <app-title
                icon="key"
                :description="$t('view.security.change_password_description')"
              >
                {{ $t("view.security.change_password") }}
              </app-title>
            </div>
          </template>
          <div class="p-5">
            <app-form-row
              :label="$t('view.security.current_password')"
              :description="$t('view.security.current_password_description')"
            >
              <el-input
                v-model="passwordChangeForm.current_password"
                size="medium"
                type="password"
                maxlength="16"
                show-password
              ></el-input>
            </app-form-row>
            <app-form-row
              :label="$t('view.security.password')"
              :description="$t('view.security.password_description')"
            >
              <app-form-password-input
                @generate="handleChangePassword"
                v-model="passwordChangeForm.password"
              ></app-form-password-input>
            </app-form-row>
            <app-form-row :label="$t('view.security.password_confirmation')">
              <el-input
                v-model="passwordChangeForm.password_confirmation"
                size="medium"
                type="password"
                maxlength="16"
                show-password
              ></el-input>
            </app-form-row>
          </div>
          <template #footer>
            <div class="p-5">
              <app-button
                color="primary"
                :fulled="true"
                size="lg"
                @click="changePassword"
                >{{ $t("view.security.change_password") }}</app-button
              >
            </div>
            <app-information v-model="errors"></app-information>
          </template>
        </Modal>

        <div class="flex flex-col border-b border-zinc-800 pb-10 mt-10">
          <div
            class="rounded-lg flex items-center justify-center h-16 w-16 font-thin text-xl bg-gradient-to-br from-green-800 to-green-900"
          >
            <app-icon name="fingerprint"></app-icon>
          </div>
          <div class="flex space-x-5 mt-4 mb-10 items-center">
            <div class="flex-1">
              <h2 class="font-bold text-3xl mb-3">
                {{ $t("view.security.tfa") }}
              </h2>
              <div class="text-sm">
                {{ $t("view.security.tfa_description") }}
              </div>
            </div>
          </div>
          <template :key="method.key" v-for="method in tfaMethods">
            <app-form-row
              v-if="
                !currentUser.has_tfa ||
                method.key ==
                  $api.getEnumByID('t_f_a_method', currentUser.tfa_method).key
              "
              :label="$t(`view.security.tfa_${method.key}_description`)"
              :description="$t(`view.security.tfa_${method.key}_description`)"
            >
              <div>
                <div class="inline-block" @click="tfaEnableRequest(method.key)">
                  <app-button
                    v-if="!currentUser.has_tfa"
                    prefix-icon="qrcode"
                    suffix-icon="fingerprint"
                    :loading="tfa[method.key].loading"
                  >
                    {{ $t(`view.security.tfa_${method.key}`) }}
                  </app-button>
                  <app-button
                    v-else
                    @click="tfaDisableRequest(method.key)"
                    prefix-icon="qrcode"
                    suffix-icon="fingerprint"
                    :loading="tfa[method.key].loading"
                    color="warning"
                  >
                    {{ $t("layout.account.two_factor_cancel_title") }}
                  </app-button>
                </div>
              </div>
              <app-information
                class="mt-3"
                v-model="tfa[method.key].errors"
              ></app-information>
            </app-form-row>
            <Modal size="mini" v-model="tfa[method.key].visible">
              <template #header>
                <div class="p-5">
                  <app-title
                    icon="fingerprint"
                    :description="$t('view.security.tfa_description')"
                    >{{ $t("view.security.tfa") }}</app-title
                  >
                </div>
              </template>
              <div class="p-5" v-if="tfa[method.key].visible">
                <app-form-row
                  v-if="['authenticator'].includes(method.key)"
                  :label="$t('layout.account.two_factor_qr')"
                  :description="$t('layout.account.two_factor_qr_description')"
                >
                  <div class="flex mb-4 justify-center" style="height: 310px">
                    <qrcode-vue
                      :size="310"
                      level="H"
                      :value="tfa[method.key].activateRequestResponse.data.url"
                    ></qrcode-vue>
                  </div>
                </app-form-row>
                <app-form-row
                  :label="$t('layout.account.code')"
                  :description="$t('layout.account.code_description')"
                >
                  <el-input
                    ref="secret"
                    v-model="tfa[method.key].form.secret"
                  ></el-input>
                </app-form-row>
              </div>
              <template #footer>
                <div class="flex space-y-5 flex-col p-5">
                  <div class="flex-1">
                    <app-button
                      class="w-full"
                      suffix-icon="arrow-right"
                      @click="tfaVerify(method.key)"
                    >
                      {{ $t("verify") }}
                    </app-button>
                  </div>
                </div>
              </template>
            </Modal>
          </template>
        </div>
      </app-module-body>
    </app-module-main>
  </app-module>
</template>
<script>
import QrcodeVue from "qrcode.vue";
import Confirm from "@/components/app/Confirm";
import Modal from "@/components/app/Modal";
import PreferencesComponent from "@/mixins/PreferencesComponent";
import Emitter from "@/utils/Emitter";

export default {
  components: {
    QrcodeVue,
    Confirm,
    Modal,
  },
  props: {
    layout: {
      required: false,
      default: "admin",
    },
    userInfo: {
      required: false,
      default: () => ({}),
    },
  },
  data() {
    return {
      changePasswordVisible: false,
      accountInformationVisible: false,
      tfaAuthenticatorVisible: true,
      prefixUrl: "me",
      profilePicture: null,
      profilePictureLoading: false,
      twoFactorRemoveVerificationErrors: [],
      avatars: [
        { type: "text", background: "#2b3035", color: "#FFF", key: "" },
        { type: "text", background: "#6b6b6b", color: "#FFF", key: "" },
        { type: "text", background: "#f44336", color: "#FFF", key: "" },
        { type: "text", background: "#e91e63", color: "#FFF", key: "" },
        { type: "text", background: "#9c27b0", color: "#FFF", key: "" },
        { type: "text", background: "#673ab7", color: "#FFF", key: "" },
        { type: "text", background: "#3f51b5", color: "#FFF", key: "" },
        { type: "text", background: "#2196f3", color: "#FFF", key: "" },
        { type: "text", background: "#03a9f4", color: "#FFF", key: "" },
        { type: "text", background: "#00bcd4", color: "#FFF", key: "" },
        { type: "text", background: "#009688", color: "#FFF", key: "" },
        { type: "text", background: "#4caf50", color: "#FFF", key: "" },
      ],
      passwordChangeForm: {
        current_password: "",
        password: "",
        password_confirmation: "",
      },
      profileDetailForm: {
        id: "",
        first_name: "",
        last_name: "",
        national_id: "",
        birth_date: "",
        phone: "",
        email: "",
      },
      tfa: {
        mail: {
          visible: false,
          loading: false,
          errors: [],
          activateRequestResponse: {},
          form: { secret: "" },
        },
        authenticator: {
          visible: false,
          loading: false,
          errors: [],
          activateRequestResponse: {},
          form: { secret: "" },
        },
      },
      twoFactor: {
        form: {
          visible: false,
          secret: "",
        },
        verificationForm: {
          errors: [],
          visible: false,
          secret: "",
        },
        loading: false,
        errors: [],
        verificationAlertVisible: false,
        authenticatorVisible: false,
        response: {},
      },
    };
  },
  computed: {
    tfaMethods() {
      return this.$api
        .getEnums("t_f_a_method")
        .filter((item) => item.key != "none");
    },
    isTypeAdmin() {
      return this.$api.isempty(this.userInfo);
    },
  },
  watch: {
    userInfo: {
      handler() {
        this.handleTypeChange();
      },
      deep: true,
    },
  },
  created() {
    this.clearUserErrors();
    this.profileDetailForm = {
      id: this.isTypeAdmin ? this.currentUser : this.userInfo.id,
      first_name: this.isTypeAdmin
        ? this.currentUser.first_name
        : this.userInfo.first_name,
      last_name: this.isTypeAdmin
        ? this.currentUser.last_name
        : this.userInfo.last_name,
      email: this.isTypeAdmin ? this.currentUser.email : this.userInfo.email,
      phone: this.isTypeAdmin ? this.currentUser.phone : this.userInfo.phone,
      national_id: this.isTypeAdmin
        ? this.currentUser.national_id
        : this.userInfo.national_id,
      birth_date: this.isTypeAdmin
        ? this.currentUser.birth_date
        : this.userInfo.birth_date,
    };
    this.handleTypeChange();
  },
  methods: {
    handleChangePassword(value) {
      this.passwordChangeForm.new_password_repeat = value;
    },
    handleTypeChange() {
      // @todo: change prefixUrl to user APIs when it's ready
      this.prefixUrl = this.$api.isempty(this.userInfo) ? "me" : "me";
    },
    updateProfileDetails() {
      if (this.isTypeAdmin) {
        this.currentUser.first_name = this.profileDetailForm.first_name;
        this.currentUser.last_name = this.profileDetailForm.last_name;
        this.currentUser.email = this.profileDetailForm.email;
        this.currentUser.phone = this.profileDetailForm.phone;
        this.currentUser.national_id = this.profileDetailForm.national_id;
        this.currentUser.birth_date = this.profileDetailForm.birth_date;
        this.updateSettings(() => {});
      } else {
        let cache = this.profileDetailForm;
        this.$api.put(
          "users/" + cache.id,
          cache,
          (response) => {
            this.errors = [];
            this.$message.success(this.$t("saved"));
            this.$router.go();
          },
          (code, err) => {
            this.errors = err;
          }
        );
      }
    },
    setAvatar(type, key) {
      this.currentUser.settings["avatar"] = {
        type,
        key,
      };
      this.updateSettings();
    },
    changePassword() {
      this.$api.put(
        this.prefixUrl,
        this.passwordChangeForm,
        (response) => {
          this.errors = [];
          this.passwordChangeForm.password = "";
          this.passwordChangeForm.new_password_repeat = "";
          this.passwordChangeForm.new_password = "";
          this.passwordResetModalVisible = false;
          this.$message.success(this.$t("saved"));
          this.changePasswordVisible = false;
        },
        (code, errors) => {
          this.errors = errors;
        }
      );
    },
    tfaHideVerification(method) {
      this.tfa[method].loading = false;
      this.tfa[method].errors = [];
      this.tfa[method].visible = false;
    },
    tfaVerificationShow(method) {
      this.tfa[method].visible = true;
    },
    tfaEnableRequest(method) {
      this.tfa[method].loading = true;
      let success = (response) => {
        this.tfa[method].activateRequestResponse = response.data;
        this.tfaVerificationShow(method);
        this.tfa[method].loading = false;
        this.tfa[method].errors = [];
      };
      let failed = (code, errors) => {
        if (errors.find((error) => error.key == "tfa_failed"))
          this.tfa[method].visible = false;
        this.tfa[method].loading = false;
        this.tfa[method].errors = errors;
      };
      if (method == "authenticator")
        this.twoFactorActivateWithAuthenticator(success, failed);
      else if (method == "mail")
        this.twoFactorActivateWithEmail(success, failed);
    },
    twoFactorActivateWithEmail(success = () => {}, failed = () => {}) {
      this.tfa.mail.loading = true;
      this.$api.post(
        this.prefixUrl + "/tfa/send",
        {
          purpose: "enable_tfa",
        },
        (response) => {
          success(response);
        },
        (code, errors) => {
          failed(code, errors);
        }
      );
    },
    twoFactorActivateWithAuthenticator(success = () => {}, failed = () => {}) {
      this.$api.get(
        this.prefixUrl + "/tfa/google-qrcode",
        {},
        (response) => {
          success(response);
        },
        (code, errors) => {
          failed(code, errors);
        }
      );
    },
    twoFactorActivateWithAuthenticatorVerification() {
      this.twoFactorActivate(
        "authenticator",
        this.twoFactor.form.secret,
        () => {
          this.twoFactor.authenticatorVisible = false;
        }
      );
    },
    tfaVerify(methodKey) {
      let method = this.$api.getEnumByKey("t_f_a_method", methodKey);
      this.tfa[methodKey].loading = true;
      this.$api.put(
        this.prefixUrl +
          "/tfa/" +
          (this.currentUser.has_tfa ? "disable" : "enable"),
        { ...this.tfa[methodKey].form, method: method.value },
        (response) => {
          this.tfa[methodKey].loading = false;
          this.currentUser.has_tfa = true;
          this.currentUser.tfa_method = method.value;
          this.twoFactor.errors = [];
          this.updateCurrentUser({ sync: false });
          Emitter.emit("twoFactorActivated");
          ElMessage.success(this.$t("layout.account.success"));
        },
        (code, errors) => {
          this.tfa[methodKey].visible = false;
          this.tfa[methodKey].errors = errors;
          this.tfa[methodKey].loading = false;
        }
      );
    },
    tfaDisableRequest(method) {
      this.tfa[method].loading = true;
      let success = (response) => {
        this.tfa[method].activateRequestResponse = response.data;
        this.tfaVerificationShow(method);
        this.tfa[method].loading = false;
      };
      let failed = () => {
        this.tfa[method].loading = false;
      };
      if (method == "authenticator")
        this.twoFactorActivateWithAuthenticator(success, failed);
      // this.tfa[method.key].loading = true;
      // this.$api.post(
      //   this.prefixUrl + "/tfa/disable",
      //   {},
      //   (response) => {
      //     this.tfaVerificationShow(this.tfa[method.key]);
      //     this.tfa[method.key].loading = false;
      //     this.tfa[method.key].errors = [];
      //   },
      //   (code, errors) => {
      //     this.tfa[method.key].loading = false;
      //     this.tfa[method.key].errors = errors;
      //     this.tfaVerificationShow(this.tfa[method.key]);
      //   }
      // );
    },
    twoFactorRemoveVerification() {
      this.twoFactor.loading = true;
      this.$api.delete(
        this.prefixUrl + "/two-factor",
        this.twoFactor.verificationForm,
        (response) => {
          this.twoFactor.loading = false;
          this.twoFactorRemoveVerificationErrors = [];
          this.currentUser.has_tfa = false;
          this.currentUser.tfa_method = null;
          this.twoFactor.verificationForm.secret = "";
          this.twoFactor.verificationForm.visible = false;
          this.updateCurrentUser({ sync: false });
          ElMessage.success(this.$t("layout.account.two_factor_canceled"));
        },
        (code, errors) => {
          this.twoFactor.loading = false;
          this.twoFactorRemoveVerificationErrors = errors;
        }
      );
    },
  },
  mixins: [PreferencesComponent],
};
</script>
