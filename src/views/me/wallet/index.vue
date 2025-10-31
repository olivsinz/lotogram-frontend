<template>
  <app-module>
    <app-module-main>
      <app-module-header></app-module-header>
      <app-module-body>
        <app-skeleton v-if="loading"></app-skeleton>
        <template v-else>
          <div class="flex items-center justify-between mb-2 py-10">
            <div class="text-center flex-1">
              <div class="flex flex-col items-center space-y-1 text-sm">
                <span class="uppercase tracking-wider text-gray-500"
                  >Bakiyem</span
                >
                <h2
                  class="text-3xl font-semibold inline-block text-gradient-primary"
                >
                  {{ $formatter.price(currentUser.balances.balance) }}
                </h2>
                <p>
                  Bonus:
                  <span class="font-bold ml-2 text-gradient-primary">
                    {{ $formatter.price(currentUser.balances.bonus_balance) }}</span
                  >
                </p>
                <p>
                  Çekilebilir Bakiye:
                  <span class="font-bold ml-2 text-gradient-secondary">
                    {{
                      $formatter.price(currentUser.balances.withdrawable_balance)
                    }}</span
                  >
                </p>
              </div>
            </div>
          </div>
          <div
            class="flex flex-col md:flex-row md:space-x-5 md:space-y-0 space-y-5 mt-6"
          >
            <div
              class="flex-1 rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-900 p-4"
            >
              <app-icon
                type="duotone"
                name="arrow-circle-up"
                class="text-4xl mb-2"
              ></app-icon>
              <h2 class="font-bold text-xl">
                {{ $t("view.wallet.deposit_title") }}
              </h2>
              <small class="block min-h-[50px]">
                {{ $t("view.wallet.deposit_description") }}
              </small>
              <app-button
                :rounded="true"
                @click="showTransfer('deposit')"
                class="mt-2"
                :fulled="true"
                prefix-icon="plus"
                >{{ $t("view.wallet.deposit") }}</app-button
              >
            </div>
            <div
              class="flex-1 rounded-2xl bg-gradient-to-br from-zinc-600 to-zinc-900 p-4"
            >
              <app-icon
                type="duotone"
                name="arrow-circle-down"
                class="text-4xl mb-2"
              ></app-icon>
              <h2 class="font-bold text-xl">
                {{ $t("view.wallet.withdraw_title") }}
              </h2>
              <small class="block min-h-[50px]">
                {{ $t("view.wallet.withdraw_description") }}
              </small>
              <app-button
                :rounded="true"
                @click="showTransfer('withdraw')"
                color="default"
                class="mt-2"
                :fulled="true"
                prefix-icon="minus"
                >{{ $t("view.wallet.withdraw") }}</app-button
              >
            </div>
          </div>
          <div
            @click="$router.push('/account/transaction')"
            class="mb-2 mt-10 text-indigo-200 flex items-center cursor-pointer"
          >
            <h2 class="flex-1 text-lg font-semibold">Son İşlemler</h2>
            <div class="w-auto text-gray-500">
              Tüm İşlemler <app-icon class="ml-2" name="arrow-right"></app-icon>
            </div>
          </div>
          <List></List>
        </template>
      </app-module-body>
    </app-module-main>
  </app-module>
  <Transfer ref="transfer"></Transfer>
</template>
<script>
import Transfer from "./Transfer";
import List from "./../transaction/List";
import { mapActions, mapGetters } from "vuex";

export default {
  components: {
    Transfer,
    List,
  },
  data() {
    return {
      loading: false,
      errors: [],
      total: 500,
    };
  },
  created() {
    this.getBalace();
  },
  computed: {
    ...mapGetters(["currentUser"]),
  },
  methods: {
    ...mapActions(["updateCurrentUser"]),
    getBalace() {
      this.loading = true;
      this.$api.get(
        "me/balance",
        {},
        (response) => {
          this.currentUser.balances.withdrawable_balance = parseFloat(
            response.data.data.withdrawable_balance
          );
          this.currentUser.balances.balance = parseFloat(
            response.data.data.balance
          );
          this.currentUser.balances.bonus_balance = parseFloat(
            response.data.data.bonus_balance
          );
          this.updateCurrentUser({ sync: false });
          this.loading = false;
        },
        (code, errors) => {
          this.loading = false;
        }
      );
    },
    showTransfer(type) {
      this.$refs.transfer.show(type);
    },
    hideTransfer() {
      this.$refs.transfer.hide();
    },
  },
};
</script>