<template>
  <main-module v-if="response.id">
    <main-module-main>
      <main-module-body>
        <div
          class="transition-all duration-1000 relative z-20"
          :class="competitionStarted ? 'min-h-[70vh]' : 'min-h-0'"
        >
          <div
            v-if="!competitionStarted"
            class="py-14 flex items-center transition-all duration-1000"
            :class="
              competitionStarted
                ? 'min-h-auto opacity-0'
                : 'min-h-0 opacity-100'
            "
          >
            <div class="flex-1 flex flex-col justify-center text-center">
              <div class="mb-4">
                <app-badge color="default" class="text-xs w-auto">
                  {{
                    $api.getEnumByID("competition_status", response.status)
                      .string
                  }}
                </app-badge>
              </div>
              <h3 class="text-5xl mt-2 mb-4 font-bold text-gradient-primary">
                {{ response.title }}
              </h3>
              <app-label :text="true" :label="$t('total_reward')">
                <span class="ml-2 font-bold text-gradient-secondary text-3xl">{{
                  $formatter.price(response.total_reward_amount)
                }}</span>
              </app-label>
              <div>
                <Countdown
                  :target-date="response.planned_finish_at"
                  :display-parts="['days', 'hours', 'minutes', 'seconds']"
                ></Countdown>
              </div>
              <div class="w-auto mt-6">
                <app-button
                  :rounded="true"
                  v-if="!competitionStarted"
                  @click="showUnpurchasedsTicket(response)"
                  prefix-icon="ticket"
                  size="lg"
                  color="default"
                  suffix-icon="arrow-right"
                >
                  {{ $t("view.competition.buy_ticket") }}
                  <span class="text-gradient-primary ml-2">{{
                    $formatter.price(response.ticket_amount)
                  }}</span>
                </app-button>
              </div>
            </div>
          </div>
          <div v-if="competitionStarted && ballsCreated && response.id">
            <Game
              :competition="response"
              :balls="balls"
              @finish="handleGameFinished"
            ></Game>
          </div>
        </div>
        <app-card class="relative z-20">
          <h2 class="font-bold text-xl mb-3">{{ response.title }}</h2>
          <div class="md:flex hidden space-x-5 items-center mb-3">
            <div class="w-auto">
              <app-label icon="money-bill" label="Ödül" :text="true">
                <span
                  class="font-bold text-xl bg-gradient-to-r from-indigo-600 to-indigo-400 inline-block text-transparent bg-clip-text"
                  >{{ $formatter.price(response.total_reward_amount) }}</span
                >
              </app-label>
            </div>
            <div class="w-auto" v-if="response.total_users">
              <app-label icon="user" label="Katılımcı Sayısı" :text="true">
                {{ response.total_users }} kişi
              </app-label>
            </div>
            <div class="w-auto" v-if="response.total_tickets">
              <app-label icon="ticket" label="Alınan Bilet Sayısı" :text="true">
                {{ response.total_tickets }} bilet alındı
              </app-label>
            </div>
            <div class="flex-1"></div>
            <div class="w-auto" v-if="!competitionStarted">
              <app-button
                :rounded="true"
                @click="showUnpurchasedsTicket(response)"
                prefix-icon="ticket"
                color="default"
                suffix-icon="arrow-right"
              >
                {{ $t("view.competition.buy_ticket") }}
                <span class="text-gradient-primary ml-2">{{
                  $formatter.price(response.ticket_amount)
                }}</span>
              </app-button>
            </div>
          </div>
          <div>
            <Tabs
              :my-ticket-count="myTickets.length"
              :competition="response"
            ></Tabs>
          </div>

          <template v-if="$route.query.tab == 'all-tickets'">
            <app-list
              type="grid"
              :gap="5"
              ref="purchasedTickets"
              :per-page="100"
              :url="`competitions/${this.response.id}/purchased`"
            >
              <template v-slot="scope">
                <div>
                  <div class="pb-4 flex space-x-3 items-center">
                    <div class="w-auto">
                      <app-avatar
                        :size="24"
                        :user="{ first_name: scope.row.user.username }"
                      ></app-avatar>
                    </div>
                    <div class="flex-1">
                      <h2 class="font-medium">{{ scope.row.user.username }}</h2>
                    </div>
                  </div>
                  <Ticket :ticket="scope.row"></Ticket>
                </div>
              </template>
            </app-list>
          </template>
          <template v-else>
            <app-skeleton v-if="purchasedMeTicketsLoading"></app-skeleton>
            <app-empty
              icon="ticket"
              :title="$t('view.competition.my_tickets_empty')"
              :description="$t('view.competition.my_tickets_empty_description')"
              v-else-if="myTickets.length == 0"
            >
              <app-button
                v-if="!competitionStarted"
                :rounded="true"
                @click="showUnpurchasedsTicket(response)"
                prefix-icon="ticket"
                size="lg"
                color="default"
                suffix-icon="arrow-right"
              >
                {{ $t("view.competition.buy_ticket") }}
                <span class="text-gradient-primary ml-2">{{
                  $formatter.price(response.ticket_amount)
                }}</span>
              </app-button>
            </app-empty>
            <div v-else class="mt-5 grid grid-cols-3 gap-5">
              <div :key="ticket.id" v-for="ticket in myTickets">
                <div class="pb-4 flex space-x-3 items-center">
                  <div class="w-auto">
                    <app-avatar
                      :size="24"
                      :user="{ first_name: ticket.user.username }"
                    ></app-avatar>
                  </div>
                  <div class="flex-1">
                    <h2 class="font-medium">{{ ticket.user.username }}</h2>
                  </div>
                </div>
                <Ticket :ticket="ticket"></Ticket>
              </div>
            </div>
          </template>
        </app-card>
      </main-module-body>
    </main-module-main>
  </main-module>
  <div class="fixed left-0 right-0 top-0">
    <div class="w-[1000] aspect-square bg-red"></div>
  </div>
  <UnpurchasedTickets
    :competition="response"
    :tickets="response?.available_tickets"
    ref="unpurchasedTickets"
  ></UnpurchasedTickets>
  <Balls @create="setBalls" ref="balls" v-if="competitionStarted"></Balls>
  <Firework></Firework>
</template>
<script>
import Emitter from "@/utils/Emitter";
import API from "@/utils/API";
import Countdown from "./Countdown.vue";
import Balls from "./Balls.vue";
import Game from "./Game.vue";
import Firework from "./Firework.vue";
import Tabs from "./Tabs.vue";
import Ticket from "./Ticket.vue";
import module from "./module";
import UnpurchasedTickets from "./UnpurchasedTickets.vue";
import { mapGetters } from "vuex";
import moment from "moment";

export default {
  components: {
    UnpurchasedTickets,
    Countdown,
    Balls,
    Game,
    Tabs,
    Ticket,
    Firework,
  },
  data() {
    return {
      purchasedTicketsLoading: false,
      purchasedMeTicketsLoading: false,
      ballsVisible: false,
      competitionStarted: false,
      purchasedTickets: [],
      myTickets: [],
      response: { ...module.form },
      ballsCreated: false,
      balls: [],
      lottery: null,
    };
  },
  computed: {
    ...mapGetters(["currentUser"]),
    competitionStarted() {
      if (!this.response.status) return false;
      return !["canceled", "passive", "active"].includes(
        this.$api.getEnumByID("competition_status", this.response.status).key
      );
    },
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
  created() {
    this.listenEvents();
    this.$nextTick(() => {
      if (this.currentUser?.id) this.getPurchasedMeTickets();
    });
  },
  methods: {
    getPurchasedTickets() {
      this.purchasedTicketsLoading = true;
      this.$api.get(
        `competitions/${this.response.id}/purchased`,
        {},
        (response) => {
          this.purchasedTickets = response.data.data;
          this.purchasedTicketsLoading = false;
        },
        (code, errors) => {
          this.purchasedTicketsLoading = false;
        }
      );
    },
    getPurchasedMeTickets() {
      this.purchasedMeTicketsLoading = true;
      this.$api.get(
        `competitions/${this.response.id}/purchased/me`,
        {},
        (response) => {
          this.myTickets = response.data.data;
          this.purchasedMeTicketsLoading = false;
        },
        (code, errors) => {
          this.purchasedMeTicketsLoading = false;
        }
      );
    },
    handleGameFinished() {
      this.$refs.balls.hide();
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
    handleCompetitionStatusChanged(e) {
      if (e.competition.id != this.response.id) return;
      this.response.status = e.competition.status;
    },
    handleCompetitionTicketPurchased(e) {
      if (e.ticket.competition.id != this.response.id) return;
      this.response.total_reward_amount =
        e.ticket.competition.total_reward_amount || null;
      this.response.total_users = e.ticket.competition.total_users || null;
      this.response.total_tickets = e.ticket.competition.total_tickets || null;
      this.myTickets.push({
        ...e.ticket,
      });
    },
    showUnpurchasedsTicket() {
      this.$nextTick(() => {
        this.$refs.unpurchasedTickets.show();
      });
    },
    hideUnpurchasedsTicket() {
      this.$refs.unpurchasedTickets.hide();
    },
    // startCompetition() {
    //   if (
    //     ["canceled", "passive"].includes(
    //       this.$api.getEnumByID("competition_status", this.response.status).key
    //     )
    //   )
    //     return;
    //   this.competitionStarted = true;
    //   document.body.style.overflow = "none";
    // },
    setBalls(balls) {
      this.balls = balls;
      this.ballsCreated = true;
    },
  },
  beforeRouteEnter(to, from, next) {
    API.get("competitions/" + to.params.id, {}, (response) => {
      next((wm) => {
        wm.response = response.data.data;
      });
    });
  },
};
</script>
