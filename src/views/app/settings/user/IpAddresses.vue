<template>
  <Modal size="medium" v-model="visible">
    <template #header>
      <div class="p-5">
        <app-title
          icon="cogs"
          :description="$t('view.provider.ip_address.description')"
        >
          {{ $t("view.provider.ip_address.title") }}
        </app-title>
      </div>
    </template>
    <div class="p-5">
      <app-form-row
        :label="$t('view.provider.ip_address.name')"
        :description="$t('view.provider.ip_address.name_description')"
      >
        <el-input autofocus="true" v-model="form.ip_address"></el-input>
      </app-form-row>
    </div>
    <template #footer>
      <div class="p-5">
        <app-information v-model="errors" class="mb-4"></app-information>
        <app-button
          :loading="loading"
          @click="form.id ? update() : assing()"
          :fulled="true"
          >{{ $t("save") }}</app-button
        >
      </div>
    </template>
  </Modal>
  <app-list
    type="grid"
    ref="ipAddresses"
    :perPage="5"
    :url="`users/${provider.id}/ip-addresses`"
  >
    <template #action>
      <app-button @click="show()" suffix-icon="plus">{{
        $t("add")
      }}</app-button>
    </template>
    <template #prepend>
      <div
        @click="show()"
        class="rounded-lg h-full items-center justify-center p-3 bg-gray-100 flex mb-4 overflow-hidden cursor-pointer hover:bg-gray-100"
      >
        <div>
          <app-icon name="plus" class="text-xl"></app-icon>
        </div>
      </div>
    </template>
    <template v-slot="scope">
      <div class="rounded-lg bg-white border border-gray-200 relative">
        <div class="p-5 flex items-center space-x-3">
          <div class="flex-1">
            <h2 class="font-medium text-sm mb-2">{{ scope.row.ip_address }}</h2>
            <small class="text-gray-500">
              <app-badge type="text" prefix-icon="calendar">
                <app-text-date
                  type="created"
                  :text="scope.row.created_at"
                ></app-text-date>
              </app-badge>
            </small>
          </div>
          <div class="w-auto flex">
            <div
              @click="showRevokeConfirm(scope.row)"
              class="h-8 w-8 hover:bg-gray-100 cursor-pointer rounded-full flex items-center justify-center"
            >
              <app-icon class="text-sm text-red-500" name="trash"></app-icon>
            </div>
          </div>
          <div class="w-auto">
            <app-switch
              @change="update(scope.row)"
              v-model="scope.row.is_active"
            ></app-switch>
          </div>
        </div>
      </div>
    </template>
  </app-list>
  <Confirm v-model="revokeConfirmVisible" @confirm="revoke"></Confirm>
</template>
<script>
import module from "./module";
import Modal from "@/components/app/Modal";
import Confirm from "@/components/app/Confirm";

export default {
  components: {
    Modal,
    Confirm,
  },
  props: {
    modelValue: {
      required: true,
    },
  },
  data() {
    return {
      active: null,
      revokeConfirmVisible: false,
      form: { ...module.ipAddressForm },
      visible: false,
      loading: false,
      errors: [],
    };
  },
  computed: {
    provider: {
      set(value) {
        this.$emit("update:modelValue", value);
      },
      get() {
        return this.modelValue;
      },
    },
  },
  created() {},
  methods: {
    refresh() {
      this.$refs.ipAddresses.refresh();
    },
    showRevokeConfirm(item) {
      this.active = item;
      this.revokeConfirmVisible = true;
    },
    assing() {
      this.loading = true;
      this.$api.post(
        `users/${this.provider.id}/ip-addresses`,
        this.form,
        () => {
          this.errors = [];
          this.loading = false;
          this.refresh();
          this.hide();
        },
        (code, errors) => {
          this.errors = errors;
          this.loading = false;
        }
      );
    },
    update(ipAddress = null) {
      this.loading = true;
      this.$api.put(
        `users/${this.provider.id}/ip-addresses/${
          ipAddress.id || this.form.id
        }`,
        { ...(ipAddress ? ipAddress : this.form) },
        () => {
          this.errors = [];
          this.loading = false;
          this.refresh();
          this.hide();
        },
        (code, errors) => {
          this.errors = errors;
          this.loading = false;
        }
      );
    },
    revoke() {
      this.loading = true;
      this.$api.delete(
        `users/${this.provider.id}/ip-addresses/${this.active.id}`,
        {},
        () => {
          this.loading = false;
          this.refresh();
        },
        (code, errors) => {
          this.loading = false;
        }
      );
    },
    show(form = null) {
      this.form = form ? { ...form } : { ...module.ipAddressForm };
      this.visible = true;
    },
    hide() {
      this.visible = false;
    },
  },
};
</script>
