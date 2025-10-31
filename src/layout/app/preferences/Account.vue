<template>
  <div class="md:px-6 px-0" @keyup.enter="updateProfileDetails">
    <div
      :class="[
        false
          ? 'bg-gray-50 dark:bg-dark-800 px-5 pb-3.5 border-gray-100 dark:border-dark-700 border rounded-xl'
          : 'pb-2 pt-4 mt-2 mb-2',
      ]">
      <app-accordion>
        <template #header>
          <app-list-item>
            <template #label>
              <div class="flex group items-center">
                <div class="w-auto mb-0">
                  <app-avatar
                    :class="!$route.params.id ? 'group-hover:hidden' : 'block'"
                    :user="profileDetailForm.id"
                    :size="80"></app-avatar>
                  <div
                    :class="
                      !$route.params.id ? 'hidden group-hover:flex' : 'hidden'
                    "
                    class="bg-gray-200 dark:bg-dark-600 md:h-20 md:w-20 h-16 w-16 rounded-full items-center justify-center">
                    <app-file
                      v-if="!$route.params.id"
                      :show-list="false"
                      :multiple="false"
                      v-model="profilePicture"
                      @change="saveProfilePicture">
                      <div class="text-center truncate">
                        <app-icon
                          class="text-lg text-gray-500 dark:text-dark-400"
                          name="upload"></app-icon>
                        <span
                          class="block text-gray-700 dark:text-dark-200 text-normal">
                          {{ $t("layout.account.load") }}
                        </span>
                      </div>
                    </app-file>
                  </div>
                </div>
                <div class="flex-1">
                  <div class="mx-6 block">
                    <span class="font-semibold dark:text-gray-200 text-lg">
                      {{ profileDetailForm.name }}
                    </span>
                    <div
                      class="text-xs text-gray-600 dark:text-dark-300 font-normal flex flex-col">
                      <app-badge
                        type="text"
                        prefix-icon="envelope"
                        :label="profileDetailForm.email"></app-badge>
                      <app-badge
                        type="text"
                        prefix-icon="phone"
                        :label="profileDetailForm.phone"></app-badge>
                    </div>
                  </div>
                </div>
              </div>
            </template>
          </app-list-item>
        </template>
        <div class="mt-2 p-1">
          <app-information
            class="mb-4"
            v-model="userErrors"
            @close="clearUserErrors()"></app-information>
          <app-form-row :label="$t('layout.account.name_surname')">
            <el-input v-model="profileDetailForm.name"></el-input>
          </app-form-row>
          <app-form-row :label="$t('layout.account.mail_address')">
            <el-input v-model="profileDetailForm.email"></el-input>
          </app-form-row>
          <app-form-row :label="$t('layout.account.phone')">
            <app-phone-input
              v-model="profileDetailForm.phone"></app-phone-input>
          </app-form-row>
        </div>
        <div class="d-block text-right pt-2 pb-4">
          <app-button
            color="primary"
            class="mr-2"
            @click="updateProfileDetails"
            :disabled="loading">
            {{ $t("save") }}
          </app-button>
        </div>
      </app-accordion>
    </div>
  </div>
  <!-- <div class="px-6">
    <div
      class="my-4 text-sm text-gray-700 dark:text-dark-200 border-2 border-green-400 border-dashed p-6 rounded-xl"
    >
      <h6 class="text-lg font-semibold mb-2">İletişim Yöntemlerini Doğrula</h6>
      <p>
        Mikrofon erişiminiz tarayıcınız tarafıdan engellendi. Bu eylem
        varsayılan olarak tanımlanmış olabilir. Tarayıcınızda bildirimlere nasıl
        izin vereceğinizi inceleyin.
      </p>
      <div class="mt-4">
        <app-button class="mr-3" color="success" prefix-icon="envelope">
          E-postanı Doğrula
        </app-button>
        <app-button class="mr-3" color="success" prefix-icon="phone">
          Telefon Numaranı Doğrula
        </app-button>
      </div>
    </div>
  </div> -->
  <!-- <app-list-action
    label="E-posta Adresini Doğrula"
    icon="at"
    description="Devam edebilmek için e-posta adresini doğrulamalısın."
  >
    <app-button class="mr-3" color="success" prefix-icon="badge-check">
      E-posta Adresini Doğrula
    </app-button>
  </app-list-action>
  <app-list-action
    label="Telefon Numaranı Doğrula"
    icon="phone"
    description="Devam edebilmek için telefon numaranı doğrulamalısın."
  >
    <app-button class="mr-3" color="success" prefix-icon="badge-check">
      Telefon Numaranı Doğrula
    </app-button>
  </app-list-action> -->
  <div class="md:px-6 px-0" @keyup.enter="changePassword">
    <app-information class="mb-5" v-model="errors"></app-information>
    <app-form-row>
      <div
        :class="[
          false
            ? 'bg-gray-50 dark:bg-dark-800 px-5 py-3.5 border-gray-100 dark:border-dark-700 border rounded-xl'
            : 'pb-2 pt-6 border-t border-gray-100 dark:border-dark-700 mt-2 mb-2',
        ]">
        <app-accordion>
          <template #header>
            <app-list-item
              :label="$t('component.preferences.change_password')"
              icon="lock"></app-list-item>
          </template>
          <div class="p-1">
            <app-form-row
              :label="$t('component.preferences.current_password')"
              :description="
                $t('component.preferences.current_password_description')
              ">
              <el-input
                v-model="passwordChangeForm.password"
                size="medium"
                type="password"
                maxlength="16"
                show-password></el-input>
            </app-form-row>
            <app-form-row
              :label="$t('component.preferences.new_password')"
              :description="
                $t('component.preferences.new_password_description')
              ">
              <app-form-password-input
                @generate="handleChangePassword"
                v-model="
                  passwordChangeForm.new_password
                "></app-form-password-input>
            </app-form-row>
            <app-form-row :label="$t('component.preferences.repeat_password')">
              <el-input
                v-model="passwordChangeForm.new_password_repeat"
                size="medium"
                type="password"
                maxlength="16"
                show-password></el-input>
            </app-form-row>
            <div class="pb-4 text-right">
              <app-button color="primary" @click="changePassword">{{
                $t("component.preferences.change_password_save_button")
              }}</app-button>
            </div>
          </div>
        </app-accordion>
      </div>
    </app-form-row>
  </div>

  <div class="md:px-6 px-0">
    <app-form-row>
      <div
        :class="[
          false
            ? 'bg-gray-50 dark:bg-dark-800 px-5 py-3.5 border-gray-100 border rounded-xl'
            : 'pb-2 pt-6 border-t border-gray-100 dark:border-dark-700 mt-2 mb-2',
        ]">
        <app-accordion :is-open="true">
          <template #header>
            <app-list-item
              :description="
                $t('component.preferences.two_factor_auth_description')
              "
              :label="$t('component.preferences.two_factor_auth')"
              icon="fingerprint"></app-list-item>
          </template>
          <div class="px-2">
            <div class="flex md:flex-row flex-col-reverse">
              <div class="flex-1 pt-10">
                <h6 class="font-bold text-gray-900 dark:text-dark-50 text-lg">
                  {{ $t("layout.account.two_factor_title") }}
                </h6>
                <span class="block dark:text-dark-400">{{
                  $t("layout.account.two_facto_description")
                }}</span>
              </div>
              <div class="w-48">
                <app-svg src="/assets/img/svg/two-factor.svg"></app-svg>
              </div>
            </div>
            <div class="mb-5">
              <app-information v-model="twoFactor.errors"></app-information>
            </div>

            <template v-if="!currentUser.is_tfa">
              <app-form-row
                :label="$t('layout.account.two_factor_mail')"
                :description="$t('layout.account.two_factor_mail_descripton')">
                <app-button
                  @click="twoFactorActivateWithEmail()"
                  prefix-icon="envelope"
                  suffix-icon="fingerprint"
                  :loading="twoFactor.loading">
                  {{ $t("layout.account.email_verification") }}
                </app-button>
              </app-form-row>
              <app-form-row
                :label="$t('layout.account.two_factor_authenticator')"
                :description="
                  $t('layout.account.two_factor_authenticator_description')
                ">
                <div>
                  <el-popover
                    :visible="twoFactor.authenticatorVisible"
                    placement="right"
                    trigger="manual"
                    :width="350">
                    <div class="p-5" v-if="twoFactor.authenticatorVisible">
                      <app-form-row
                        :label="$t('layout.account.two_factor_qr')"
                        :description="
                          $t('layout.account.two_factor_qr_description')
                        ">
                        <div
                          class="flex mb-4 justify-center"
                          style="height: 310px">
                          <qrcode-vue
                            v-if="twoFactor.response.qr_code"
                            :size="310"
                            level="H"
                            :value="twoFactor.response.qr_code"></qrcode-vue>
                        </div>
                        <app-button
                          @click="twoFactorActivateWithAuthenticator()"
                          type="secondary"
                          suffix-icon="refresh"
                          :loading="twoFactor.loading">
                          {{ $t("layout.account.qr_refresh") }}
                        </app-button>
                      </app-form-row>
                      <app-form-row
                        :label="$t('layout.account.code')"
                        :description="$t('layout.account.code_description')">
                        <el-input
                          ref="secret"
                          v-model="twoFactor.form.secret"></el-input>
                      </app-form-row>
                      <div class="flex space-x-3">
                        <div class="flex-1">
                          <app-button
                            color="default"
                            class="w-full"
                            @click="twoFactor.authenticatorVisible = false">
                            {{ $t("cancel") }}
                          </app-button>
                        </div>
                        <div class="flex-1">
                          <app-button
                            class="w-full"
                            suffix-icon="arrow-right"
                            @click="
                              twoFactorActivateWithAuthenticatorVerification()
                            ">
                            Doğrula
                          </app-button>
                        </div>
                      </div>
                    </div>
                    <template #reference>
                      <div
                        class="inline-block"
                        @click="twoFactorActivateWithAuthenticator()">
                        <app-button
                          prefix-icon="qrcode"
                          suffix-icon="fingerprint"
                          :loading="twoFactor.loading">
                          {{ $t("layout.account.select_authenticator") }}
                        </app-button>
                      </div>
                    </template>
                  </el-popover>
                </div>
              </app-form-row>
            </template>
            <template v-else>
              <app-form-row
                :label="$t('layout.account.two_factor_cancel_title')"
                :description="
                  $t('layout.account.two_factor_cancel_description')
                ">
                <Confirm
                  @confirm="twoFactorRemoveVerification"
                  :confirm-button-text="$t('confirm')"
                  v-model="twoFactor.verificationForm.visible"
                  icon="key-skeleton"
                  :title="$t('layout.account.verification_code')"
                  :description="
                    $t('layout.account.verification_code_description')
                  "
                  :close-on-confirm="false">
                  <app-information
                    v-model="
                      twoFactorRemoveVerificationErrors
                    "></app-information>
                  <app-form-row :label="$t('layout.account.verification_code')">
                    <el-input
                      v-model="twoFactor.verificationForm.secret"></el-input>
                  </app-form-row>
                </Confirm>
                <app-button
                  @click="twoFactorRemove()"
                  prefix-icon="qrcode"
                  suffix-icon="fingerprint"
                  :loading="twoFactor.loading"
                  color="warning">
                  {{ $t("layout.account.two_factor_cancel_title") }}
                </app-button>
              </app-form-row>
            </template>
          </div>
        </app-accordion>
      </div>
    </app-form-row>
  </div>
</template>
<script>
import Pin from "./../../../components/app/Pin.vue";
import QrcodeVue from "qrcode.vue";
import Confirm from "./../../../components/app/Confirm";
import PreferencesComponent from "./../../../mixins/PreferencesComponent";
import { mapActions } from "vuex";
import { ElMessage, ElSlider } from "element-plus";
import Emitter from "../../../utils/Emitter";
import settings from "../Settings";

export default {
  components: {
    Pin,
    QrcodeVue,
    Confirm,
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
      // The prefix url to recognize the endpoint depends on the type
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
        password: "",
        new_password_repeat: "",
        new_password: "",
      },
      profileDetailForm: {
        id: "",
        name: "",
        phone: "",
        email: "",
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
    // if the userInfo is not empty, then the type is user not admin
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
      name: this.isTypeAdmin ? this.currentUser.name : this.userInfo.name,
      email: this.isTypeAdmin ? this.currentUser.email : this.userInfo.email,
      phone: this.isTypeAdmin ? this.currentUser.phone : this.userInfo.phone,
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
    saveProfilePicture() {
      if (!this.profilePictureLoading) {
        this.profilePictureLoading = true;
        this.$api.multipart(
          "post",
          this.prefixUrl + "/profile-picture",
          {
            file: this.profilePicture,
          },
          (response) => {
            this.profilePicture = null;
            this.profilePictureLoading = false;
            this.currentUser.avatar = response.data.data;
            this.updateSettings();
          },
          (code, errors) => {
            this.profilePicture = null;
            this.profilePictureLoading = false;
            this.errors = errors;
          }
        );
      }
    },
    updateProfileDetails() {
      if (this.isTypeAdmin) {
        this.currentUser.name = this.profileDetailForm.name;
        this.currentUser.email = this.profileDetailForm.email;
        this.currentUser.phone = this.profileDetailForm.phone;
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
      this.$api.patch(
        this.prefixUrl + "/change-password",
        this.passwordChangeForm,
        (response) => {
          this.errors = [];
          this.passwordChangeForm.password = "";
          this.passwordChangeForm.new_password_repeat = "";
          this.passwordChangeForm.new_password = "";
          this.passwordResetModalVisible = false;
          this.$message.success(this.$t("saved"));
        },
        (code, errors) => {
          this.errors = errors;
        }
      );
    },
    twoFactorActivateWithEmail() {
      this.twoFactor.authenticatorVisible = false;
      this.twoFactorActivate("mail");
    },
    twoFactorActivateWithAuthenticator() {
      this.twoFactor.loading = true;
      this.$api.get(
        this.prefixUrl + "/two-factor",
        {},
        (response) => {
          this.twoFactor.response = response.data.data;
          this.twoFactor.authenticatorVisible = true;
          this.twoFactor.loading = false;
        },
        (code, errors) => {
          this.twoFactor.errors = errors;
          this.twoFactor.authenticatorVisible = false;
          this.twoFactor.loading = false;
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
    twoFactorActivate(type, secret = null, handle = () => {}) {
      let payload = {
        type: type,
        secret: secret,
      };
      if (type == "mail") {
        payload = {
          type: type,
        };
      }
      this.twoFactor.loading = true;
      this.$api.post(
        this.prefixUrl + "/two-factor",
        payload,
        (response) => {
          this.twoFactor.loading = false;
          this.currentUser.is_tfa = true;
          this.currentUser.tfa_provider = type;
          this.twoFactor.errors = [];
          this.updateCurrentUser({ sync: false });
          handle();
          Emitter.emit("twoFactorActivated");
          ElMessage.success(this.$t("layout.account.success"));
        },
        (code, errors) => {
          this.twoFactor.authenticatorVisible = false;
          this.twoFactor.errors = errors;
          this.twoFactor.loading = false;
        }
      );
    },
    twoFactorRemove() {
      if (this.currentUser.tfa_provider == "mail") {
        this.twoFactor.loading = true;
        this.$api.post(
          this.prefixUrl + "/two-factor/verification-code-for-remove",
          {},
          (response) => {
            this.twoFactor.verificationForm.visible = true;
            this.twoFactor.loading = false;
            this.twoFactorRemoveVerificationErrors = [];
          },
          (code, errors) => {
            this.twoFactor.loading = false;
            this.twoFactorRemoveVerificationErrors = errors;
            this.twoFactor.verificationForm.visible = true;
          }
        );
      } else {
        this.twoFactor.verificationForm.visible = true;
      }
    },
    twoFactorRemoveVerification() {
      this.twoFactor.loading = true;
      this.$api.delete(
        this.prefixUrl + "/two-factor",
        this.twoFactor.verificationForm,
        (response) => {
          this.twoFactor.loading = false;
          this.twoFactorRemoveVerificationErrors = [];
          this.currentUser.is_tfa = false;
          this.currentUser.tfa_provider = null;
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
