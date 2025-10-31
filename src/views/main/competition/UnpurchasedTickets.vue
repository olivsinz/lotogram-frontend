<template>
  <Modal
    :size="tickets.length == 0 && loading ? 'small' : 'large'"
    v-model="visible"
  >
    <template #header>
      <div class="p-5">
        <app-title
          :description="$t('view.competition.unpurchased_ticket.description')"
          >{{ $t("view.competition.unpurchased_ticket.title") }}</app-title
        >
        <div class="mt-4 flex space-x-5">
          <div class="flex-1">
            <el-input
              @input="getTickets"
              v-model="searchKey"
              :placeholder="$t('search')"
              :icon="true"
            >
            </el-input>
          </div>
          <div class="w-auto" v-if="tickets.length > 0">
            <app-button
              prefix-icon="ticket"
              :loading="loading"
              @click="randomTicketPurchase"
              >Ranstgele Al</app-button
            >
          </div>
        </div>
      </div>
    </template>
    <div class="p-5">
      <app-skeleton v-if="getLoading"></app-skeleton>
      <app-empty
        :description="
          $t('view.competition.unpurchased_ticket.empty_description')
        "
        :title="$t('view.competition.unpurchased_ticket.empty_title')"
        v-else-if="tickets.length == 0"
      ></app-empty>
      <div v-else class="grid grid-cols-2 gap-5">
        <template :key="ticket.id" v-for="ticket in tickets">
          <div
            :class="ticket.user ? 'animate-pulse' : ''"
            v-if="!purchasedTickets.find((p) => p.id == ticket.id)"
          >
            <Ticket :ticket="ticket">
              <app-button
                :color="ticketIsPurchased(ticket) ? 'default' : 'primary'"
                :disabled="ticketIsPurchased(ticket) || loading"
                :loading="loading && active?.id === ticket.id"
                :class="ticketIsPurchased(ticket) ? 'opacity-40' : ''"
                @click="showConfirmPayment(ticket)"
                :fulled="true"
              >
                <div class="inline-flex items-center space-x-3">
                  <div
                    class="w-auto flex items-center"
                    v-if="ticketIsPurchased(ticket)"
                  >
                    <app-avatar
                      :size="24"
                      :user="{ first_name: ticket.user.username }"
                    ></app-avatar>
                  </div>
                  <div class="flex-1 capitalize">
                    {{
                      ticketIsPurchased(ticket)
                        ? $t("view.competition.buyed_by", {
                            username: ticket.user.username,
                          })
                        : $t("view.competition.buy")
                    }}
                  </div>
                </div>
              </app-button>
            </Ticket>
          </div>
        </template>
      </div>
    </div>
    <template #footer>
      <app-information v-model="errors"></app-information>
    </template>
  </Modal>
  <Modal size="mini" v-model="confirmPaymentVisible">
    <template #header>
      <div class="p-5">
        <app-title
          :description="
            $t(
              'view.competition.unpurchased_ticket.confirm_payment_description'
            )
          "
          icon="wallet"
        >
          {{ $t("view.competition.unpurchased_ticket.confirm_payment_title") }}
        </app-title>
      </div>
    </template>
    <div class="p-5">
      <Ticket v-if="active?.id" :ticket="active" class="mb-4"> </Ticket>
      <div class="flex space-x-3">
        <div class="w-auto">
          <el-switch v-model="confirmForm.confirmation"></el-switch>
        </div>
        <div class="flex-1">
          {{
            $t(
              "view.competition.unpurchased_ticket.confirm_payment_save_for_after"
            )
          }}
        </div>
      </div>
    </div>
    <template #footer>
      <div class="p-5 flex flex-col space-y-3">
        <app-button @click="setPayment" :loading="loading">
          {{ $t("confirm") }}
        </app-button>
        <app-button @click="hideConfirmPayment" color="default">
          {{ $t("cancel") }}
        </app-button>
      </div>
    </template>
  </Modal>
  <Modal size="small" v-model="authVisible">
    <template #header>
      <div class="p-3">
        <app-title
          icon="sign-in"
          :description="
            $t('view.competition.unpurchased_ticket.auth_description')
          "
        >
          {{ $t("view.competition.unpurchased_ticket.auth_title") }}
        </app-title>
      </div>
    </template>
    <div class="p-3">
      <app-empty
        icon="sign-in"
        :title="$t('view.competition.unpurchased_ticket.auth_sub_title')"
        :description="
          $t('view.competition.unpurchased_ticket.auth_sub_description')
        "
      >
        <div class="flex flex-col space-y-3">
          <app-button
            size="lg"
            :rounded="true"
            @click="$router.push('/login')"
            >{{ $t("login") }}</app-button
          >
          <app-button
            size="lg"
            :rounded="true"
            @click="$router.push('/register')"
            color="default"
            >{{ $t("register") }}</app-button
          >
        </div>
      </app-empty>
    </div>
  </Modal>
</template>
<script>
import Modal from "@/components/app/Modal.vue";
import Ticket from "./Ticket.vue";
import module from "./module";
import { mapGetters } from "vuex";
import Emitter from "../../../utils/Emitter";

export default {
  components: {
    Ticket,
    Modal,
  },
  props: {
    competition: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      getLoading: false,
      searchKey: "",
      authVisible: false,
      active: null,
      visible: false,
      purchasedTickets: [],
      confirmPaymentVisible: false,
      showConfirm: true,
      errors: [],
      loading: false,
      tickets: [],
      confirmForm: {
        confirmation: false,
      },
    };
  },
  computed: {
    ...mapGetters(["currentUser"]),
  },
  created() {
    this.$nextTick(() => {
      this.listenEvents();
    });
  },
  beforeUnmount() {
    Emitter.off(
      "competitionStatusChanged",
      this.handleCompetitionStatusChanged
    );
    Emitter.off(
      "competitionTicketPurchased",
      this.handleCompetitionTicketPurchased
    );
  },
  methods: {
    handleCompetitionStatusChanged(e) {
      if (e.competition.id != this.competition.id) return;
      if (
        this.$api.getEnumByID("competition_status", e.competition.status) !=
        "active"
      )
        this.hide();
    },
    getTickets() {
      this.tickets = [];
      this.getLoading = true;
      let params = {};
      if (this.searchKey != "") params.number = this.searchKey;
      this.$api.get(
        `competitions/${this.competition.id}/available`,
        { ...params },
        (response) => {
          this.tickets = response.data.data;
          this.getLoading = false;
        },
        (code, errors) => {
          this.getLoading = false;
        }
      );
    },
    listenEvents() {
      Emitter.on(
        "competitionStatusChanged",
        this.handleCompetitionStatusChanged
      );
      Emitter.on(
        "competitionTicketPurchased",
        this.handleCompetitionTicketPurchased
      );
    },
    handleCompetitionTicketPurchased(e) {
      if (e.ticket.competition.id != this.competition.id) return;
      let ticketIndex = this.tickets.findIndex(
        (ticket) => ticket.id == e.ticket.id
      );
      if (ticketIndex == -1) return;
      this.tickets[ticketIndex].user = e.ticket.user;
      setTimeout(() => {
        this.purchasedTickets.push(this.tickets[ticketIndex]);
      }, 3000);
    },
    randomTicketPurchase() {
      let unpurchasedTickets = this.tickets.filter(
        (ticket) => !ticket.user && !this.purchasedTickets.includes(ticket)
      );
      let rand = Math.floor(Math.random() * unpurchasedTickets.length);
      this.showConfirmPayment(unpurchasedTickets[rand]);
    },
    setPayment() {
      this.loading = true;
      this.showConfirm = !this.confirmForm.confirmation;
      this.$api.post(
          `competitions/${this.competition.id}/tickets`,
        {
          ticket: {
            id: this.active.id,
          },
          amount: this.active.amount,
        },
        (response) => {
          this.errors = [];
          this.loading = false;
          this.hideConfirmPayment();
        },
        (code, errors) => {
          this.errors = errors;
          this.loading = false;
          this.hideConfirmPayment();
        }
      );
    },
    setActive(ticket) {
      this.active = ticket;
    },
    hideConfirmPayment() {
      this.active = null;
      this.confirmPaymentVisible = false;
    },
    showAuth() {
      this.authVisible = true;
    },
    showConfirmPayment(ticket) {
      if (!this.currentUser?.settings) {
        this.hide();
        this.showAuth();
        return;
      }
      this.setActive(ticket);
      if (this.showConfirm) this.confirmPaymentVisible = true;
      else this.setPayment();
    },
    show() {
      this.searchKey = "";
      this.getTickets();
      this.visible = true;
    },
    hide() {
      this.visible = false;
      this.hideConfirmPayment();
    },
    ticketIsPurchased(ticket) {
      return ticket.user ? true : false;
    },
  },
};
</script>
