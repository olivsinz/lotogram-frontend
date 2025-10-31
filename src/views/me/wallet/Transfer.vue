<template>
  <Modal v-if="transferType" size="medium" v-model="visible">
    <template #header>
      <div class="p-5">
        <app-title
          :with-back="form.method"
          @back="setMethod(null)"
          icon="money-bill"
          :description="
            $t('view.wallet.transfer.' + transferType + '_description')
          "
          >{{
            form.method?.name || $t("view.wallet." + transferType + "_title")
          }}</app-title
        >
      </div>
    </template>
    <div class="p-5">
      <template v-if="!form.method">
        <app-skeleton v-if="loading"></app-skeleton>
        <app-empty
          v-else-if="transferTypes[transferType].response.length == 0"
        ></app-empty>
        <template
          :key="method.slug"
          v-for="method in transferTypes[transferType].response"
        >
          <div
            @click="setMethod(method)"
            class="flex items-center space-x-5 p-5 rounded-lg bg-zinc-900 mb-5 cursor-pointer border border-transparent hover:border-indigo-500 bg-transparent"
          >
            <div class="flex-1">
              <h2 class="font-bold text-lg">{{ method.name }}</h2>
            </div>
            <div class="w-auto">
              {{ $t("view.wallet.transfer.select_method") }}
            </div>
            <div class="w-auto">
              <div
                class="h-10 w-10 flex items-center justify-center rounded-full bg-black"
              >
                <app-icon name="arrow-right" class="text-xl"></app-icon>
              </div>
            </div>
          </div>
        </template>
      </template>
      <template v-else>
        <template v-if="transferType == 'withdraw'">
          <app-empty
            icon="money-bill"
            :title="$t('view.wallet.transfer.amount')"
            :description="$t('view.wallet.transfer.amount_description')"
          >
            <app-form-row :label="$t('view.wallet.transfer.amount')">
              <app-price-input v-model="form.amount"></app-price-input>
            </app-form-row>
          </app-empty>
          <app-form-row
            :label="$t('view.wallet.transfer.account')"
            :description="$t('view.wallet.transfer.account_description')"
          >
            <el-input v-model="form.account"></el-input>
          </app-form-row>
        </template>
        <template v-else>
          <app-empty icon="spinner"></app-empty>
        </template>
      </template>
    </div>
    <template #footer>
      <div class="p-5" v-if="form.method">
        <app-button :loading="loading" :fulled="true" @click="sendRequest">{{
          $t("view.wallet.transfer.send")
        }}</app-button>
      </div>
      <app-information v-model="errors"></app-information>
    </template>
  </Modal>
  <Modal v-model="iframeVisible" :scrollable="false">
    <iframe
      :src="iframeURL"
      frameborder="0"
      class="flex-1 w-full h-full"
    ></iframe>
  </Modal>
</template>
<script>
import Modal from "@/components/app/Modal";
import module from "./module";

export default {
  components: {
    Modal,
  },
  data() {
    return {
      visible: false,
      transferType: null,
      errors: [],
      loading: false,
      form: {
        ...module.transferForm,
      },
      transferTypes: {
        deposit: {
          url: "deposits/methods",
          request: "deposits",
          response: [],
          requestResponse: null,
        },
        withdraw: {
          url: "withdraws/methods",
          request: "withdraws/virtual-wallets",
          response: [],
          requestResponse: null,
        },
      },
      iframeURL: null,
      iframeVisible: false,
    };
  },
  computed: {},
  created() {},
  methods: {
    setMethod(method) {
      this.form.method = method;
      if (this.transferType == "deposit") {
        this.sendRequest();
      }
    },
    getMethods() {
      this.loading = true;
      this.$api.get(
        this.transferTypes[this.transferType].url,
        {},
        (response) => {
          this.transferTypes[this.transferType].response = response.data.data;
          this.loading = false;
        },
        (code, errors) => {
          this.loading = false;
        }
      );
    },
    showIFrame(url) {
      window.location.href = url;
    },
    sendRequest() {
      this.loading = true;
      this.$api.post(
        this.transferTypes[this.transferType].request,
        {
          slug: this.form.method.slug,
          account: this.form.account,
          amount: this.form.amount,
        },
        (response) => {
          this.hide();
          if (this.transferType == "deposit") {
            this.showIFrame(response.data.data.url);
          }
          this.errors = [];
          this.loading = false;
        },
        (code, errors) => {
          if (
            errors.findIndex(
              (error) => error.key == "withdraw_failed.missing_profile_info"
            ) != -1
          ) {
            this.$router.push("/account/account");
            return;
          }
          this.errors = errors;
          this.loading = false;
        }
      );
    },
    show(type) {
      this.form = {
        ...module.transferForm,
      };
      this.transferType = type;
      this.transferTypes[type].response = [];
      this.getMethods();
      this.visible = true;
    },
    hide() {
      this.visible = false;
    },
  },
};
</script>