<template>
  <div v-if="step == 1">
    <div class="flex space-x-5">
      <div class="flex-1">
        <app-form-row
          :label="$t('view.user.first_name')"
          :required-field="true"
        >
          <el-input :autofocus="true" v-model="form.first_name"></el-input>
        </app-form-row>
      </div>
      <div class="flex-1">
        <app-form-row :label="$t('view.user.last_name')" :required-field="true">
          <el-input v-model="form.last_name"></el-input>
        </app-form-row>
      </div>
    </div>
    <app-form-row :label="$t('view.user.username')" :required-field="true">
      <el-input v-model="form.username"></el-input>
    </app-form-row>
    <app-form-row :label="$t('view.user.language')" :required-field="true">
      <el-radio-group v-model="form.language" size="large">
        <el-radio
          v-for="userLanguage in $api.getEnums('user_language')"
          :key="userLanguage.key"
          :label="userLanguage.value"
          border
        >
          {{ userLanguage.string }}
        </el-radio>
      </el-radio-group>
    </app-form-row>
    <app-form-row
      :required-field="true"
      :label="$t('view.user.email')"
      :description="$t('view.user.email_description')"
    >
      <el-input v-model="form.email"></el-input>
    </app-form-row>
    <template v-if="!this.$route.params.id">
      <app-form-row :label="$t('view.user.password')" :required-field="true">
        <app-form-password-input
          @generate="handleChangePassword"
          v-model="form.password"
          show-password
          type="password"
          maxlength="16"
        ></app-form-password-input>
      </app-form-row>
      <app-form-row
        :required-field="true"
        :label="$t('view.user.password_confirmation')"
        :description="$t('view.user.password_description')"
      >
        <app-form-password-input
          v-model="form.password_confirmation"
          :show-generate="false"
          :show-tips="false"
        ></app-form-password-input>
      </app-form-row>
      <app-form-row
        :label="$t('view.user.password_change_required')"
        :description="$t('view.user.password_change_required_description')"
      >
        <el-switch v-model="form.password_change_required"></el-switch>
      </app-form-row>
    </template>
  </div>
  <div v-if="step == 2">
    <template v-for="role in form.roles">
      <app-form-row
        v-if="form.id && role.name == 'Admin'"
        :required-field="true"
        :label="$t('view.user.ip')"
        :description="$t('view.user.ip_description')"
      >
        <el-input v-model="form.logginable_ip_address"></el-input>
      </app-form-row>
    </template>
    <app-form-row
      :required-field="true"
      :label="$t('view.user.title')"
      :description="$t('view.user.title_description')"
    >
      <app-select
        key="1"
        v-model="form.title"
        source="titles?shortly"
        :label="['name']"
      >
        <template v-slot:default="props">{{ props.row.name }}</template>
      </app-select>
    </app-form-row>
    <app-form-row
      :required-field="true"
      :label="$t('view.user.user_group')"
      :description="$t('view.user.user_group_description')"
    >
      <app-select
        key="1"
        v-model="form.user_group"
        source="user-groups?shortly"
        :label="['name']"
      >
        <template v-slot:default="props">{{ props.row.name }}</template>
      </app-select>
    </app-form-row>
  </div>
</template>

<script>
import FormComponentMixin from "@/mixins/FormComponent";
export default {
  data() {
    return {
      password: "",
      chars:
        "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()ABCDEFGHIJKLMNOPQRSTUVWXYZ",
      passwordLength: 12,
      randomNumber: "",
      i: "",
    };
  },
  methods: {
    handleChangePassword(value) {
      this.form.password_repeat = value;
    },
    randomPass() {
      this.password = "";
      for (this.i = 0; this.i < this.passwordLength; this.i++) {
        this.randomNumber = Math.floor(Math.random() * this.chars.length);
        this.password += this.chars.substring(
          this.randomNumber,
          this.randomNumber + 1
        );
      }
      this.form.password = this.password;
      this.form.password_repeat = this.password;
      navigator.clipboard.writeText(this.password);
    },
  },
  mixins: [FormComponentMixin],
};
</script>
