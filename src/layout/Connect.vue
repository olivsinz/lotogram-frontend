<template>
  <div
    class="fixed z-50 flex items-center justify-center top-0 left-0 right-0 bottom-0 bg-white dark:bg-dark-900"
    v-if="!online"
  >
    <transition name="el-fade-in-linear">
      <div>
        <div>
          <div class="text-center">
            <app-svg
              src="/assets/img/svg/connect.svg"
              class="w-64 mx-auto mb-4"
            />
          </div>
          <div class="text-center">
            <h6 class="font-bold text-md">
              <app-icon name="refresh" class="animate-spin mr-1"></app-icon>
              {{ $t("layout.connect.no_internet_title") }}
            </h6>
            <span class="block mb-3">
              {{ $t("layout.connect.no_internet_description") }}
            </span>
          </div>
        </div>
        <div class="text-center px-4 py-5">
          <app-button suffix-icon="sign-out" color="default" @click="logout">
            {{ $t("logout") }}
          </app-button>
        </div>
      </div>
    </transition>
  </div>
</template>
<script>
import Emitter from "./../utils/Emitter";
import { mapActions, mapGetters, mapMutations } from "vuex";
import API from "@/utils/API";

export default {
  data() {
    return {};
  },
  created() {
    this.checkPermissions();
    Emitter.on("refreshToken", () => {
      this.refreshSocket();
    });
    this.listenEvents();
  },
  computed: {
    ...mapGetters(["notifications", "currentUser", "permissions"]),
    online: () => {
      return window.navigator.onLine;
    },
  },
  beforeRouteEnter() {},
  methods: {
    ...mapActions([
      "updateCurrentUser",
      "clearNotifications",
      "pushNotification",
    ]),
    logout() {
      EventBus.$emit("logout");
    },
    listenEvents() {
      // Auth Required Events
      if (this.currentUser) {
        let wallatChannel = `user.${this.currentUser.id}`;
        this.$echo
          .private(wallatChannel)
          .listen(".balance", this.setWallet)
          .listen(".deposit_approved", this.depositApproved)
          .listen(".withdraw_approved", this.withdrawApproved)
          .listen(".bonus_approved", this.bonusApproved)
          .listen(
            ".competition_ticket_cancelled",
            this.competitionTicketCanceled
          )
          .listen(".email-verified", this.emailActivated);
      }
      let competitionChannel = `competition`;
      this.$echo
        .channel(competitionChannel)
        .listen(
          ".competition_result_announced",
          this.competitionResultAnnounced
        )
        .listen(".competition_status_changed", this.competitionStatusChanged)
        .listen(".competition_reward_started", this.competitionRewardStarted)
        .listen(".competition_ticket_won", this.competitionTicketWon)
        .listen(
          ".competition_ticket_purchased",
          this.competitionTicketPurchased
        )
        .listen(".competition_added", this.competitionStatusAdded);
    },
    depositApproved(e) {
      Emitter.emit(notifiable_type + ".");
      this.pushNotification({
        message: e.data.content,
        title: "Yatırım talebiniz hesabınıza tanımlandı.",
        payload: e,
        notifiable_type: "transaction",
        notifiable_id: e.transaction.id,
      });
    },
    withdrawApproved(e) {
      this.pushNotification({
        message: "Çekim talebiniz hesabınıza tanımlandı.",
        title: "Çekim",
        payload: e,
        notifiable_type: "transaction",
        notifiable_id: e.transaction.id,
      });
    },
    bonusApproved(e) {
      this.pushNotification({
        message: "Bonusunuz hesabınıza tanımlandı.",
        title: "Bonus",
        payload: e,
        notifiable_type: "transaction",
        notifiable_id: e.transaction.id,
      });
    },
    competitionTicketCanceled(e) {
      this.pushNotification({
        message: "Biletiniz iptal edildi.",
        title: "Bilet",
        payload: e,
        notifiable_type: "ticket",
        notifiable_id: e.ticket.id,
      });
    },
    competitionRewardStarted(e) {
      let payload = {
        id: Math.random(),
        message: `${this.$formatter.price(
          e.competition.total_reward_amount
        )} toplam ödüllü ${e.competition.title} için, ${this.$formatter.price(
          Math.floor(
            (e.competition.total_reward_amount / 100) *
              e.competition.reward.percentage
          )
        )} ödüllü ${e.competition.reward.title} başladı.`,
        owner: null,
        owner_id: null,
      };
      Emitter.emit("liveNotification", payload);
      Emitter.emit("competitionRewardStarted", e);
    },

    competitionStatusAdded(e) {},
    competitionStatusChanged(e) {
      let payload = {
        id: Math.random(),
        message: `${e.competition.title} ${
          API.getEnumByID("competition_status", e.competition.status).string
        }.`,
        owner: null,
        owner_id: null,
      };
      Emitter.emit("liveNotification", payload);
      Emitter.emit("competitionStatusChanged", e);
    },
    competitionTicketWon(e) {
      let payload = {
        id: Math.random(),
        message: `${e.ticket.competition.title} kazananı ${e.ticket.user.username}.`,
        owner: null,
        owner_id: null,
      };
      Emitter.emit("liveNotification", payload);
      Emitter.emit("competitionTicketWon", e);
    },
    competitionResultAnnounced(e) {
      let payload = {
        id: Math.random(),
        message: `${e.competition.title} çekilişi için ${e.lottery.order}. rakam ${e.lottery.number}`,
        owner: null,
        owner_id: null,
      };
      Emitter.emit("liveNotification", payload);
      Emitter.emit("competitionResultAnnounced", e);
    },
    competitionTicketPurchased(e) {
      let payload = {
        id: Math.random(),
        message: `${e.ticket.user.username}, ${e.ticket.number} numaralı bileti satın aldı.`,
        owner: null,
        owner_id: null,
      };
      Emitter.emit("liveNotification", payload);
      Emitter.emit("competitionTicketPurchased", e);
    },
    emailActivated(e) {
      Emitter.emit("emailActivated", e);
    },
    setWallet(e) {
      //this.handleUpdateUser(e);
      this.currentUser.balances.withdrawable_balance = parseFloat(
        e.withdrawable_balance
      );
      this.currentUser.balances.balance = parseFloat(e.balance);
      this.currentUser.balances.bonus_balance = parseFloat(e.bonus_balance);
      this.updateCurrentUser({ sync: false });
    },
    sendNotification(e) {
      Emitter.emit("notification", e);
      this.pushNotification({
        type: "action",
        title: e.title,
        message: e.description,
        primary: e.payload,
        module: e.module,
        payload: e,
      });
    },
    checkPermissions() {
      let self = this;
      Object.keys(self.permissions).forEach((key) => {
        navigator.permissions
          .query({ name: key })
          .then(function (permissionStatus) {
            self.permissions[key] = permissionStatus.state;
          });
      });
    },
  },
  watch: {
    "window.navigator.onLine": function (val) {
      this.online = val;
    },
  },
};
</script>
