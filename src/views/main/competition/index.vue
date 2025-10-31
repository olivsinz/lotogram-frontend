<template>
  <main-module>
    <!-- <main-module-header></main-module-header> -->
    <main-module-main>
      <main-module-body>
        <main-module class="z-20">
          <div class="py-20 items-center space-x-3">
            <app-skeleton v-if="loading"></app-skeleton>
            <div
              v-else-if="lastCompetition"
              :class="lastCompetition?.removed ? ' animate-pulse' : ''"
              class="flex flex-col space-y-5 flex-1 duration-1000 transition-all"
            >
              <div>
                <div class="mb-4">
                  <app-badge color="default" class="text-xs w-auto">
                    {{
                      $api.getEnumByID(
                        'competition_status',
                        lastCompetition.status
                      ).string
                    }}
                  </app-badge>
                </div>
                <Countdown
                  v-if="
                    $api.getEnumByID(
                      'competition_status',
                      lastCompetition.status
                    ).key == 'active'
                  "
                  :display-parts="['days', 'hours', 'minutes', 'seconds']"
                  :target-date="lastCompetition.planned_finish_at"
                ></Countdown>
              </div>
              <h3 class="text-5xl mt-2 mb-4 font-bold text-gradient-primary">
                {{ lastCompetition.title }}
              </h3>
              <app-label :text="true" :label="$t('total_reward')">
                <span class="ml-2 font-bold text-gradient-secondary text-3xl">{{
                  $formatter.price(lastCompetition.total_reward_amount)
                }}</span>
              </app-label>
              <div class="w-auto flex flex-row space-x-5 mt-10">
                <app-button
                  v-if="
                    $api.getEnumByID(
                      'competition_status',
                      lastCompetition.status
                    ).key == 'active'
                  "
                  :rounded="true"
                  @click="showUnpurchasedsTicket(lastCompetition)"
                  prefix-icon="ticket"
                  size="lg"
                  color="default"
                  suffix-icon="arrow-right"
                >
                  Bilet Al
                  <span class="text-gradient-primary ml-2">{{
                    $formatter.price(lastCompetition.ticket_amount)
                  }}</span>
                </app-button>
                <app-button
                  :rounded="true"
                  @click="$router.push('/competition/' + lastCompetition.id)"
                  size="lg"
                  suffix-icon="arrow-right"
                >
                  Çekilişi Görüntüle
                </app-button>
              </div>
              <p class="text-xs text-zinc-500">
                <app-icon class="mr-2" name="circle-info"></app-icon>Hemen bilet
                alarak piyango çekilişine başlayabilirsiniz.
              </p>
            </div>
          </div>
          <app-card class="mt-10">
            <div class="mb-5">
              <app-title icon="ball-pile">Aktif Piyangolar</app-title>
            </div>
            <app-information v-model="errors"></app-information>
            <app-skeleton v-if="loading"></app-skeleton>
            <app-empty
              v-else-if="formattedCompetitions.length == 0"
            ></app-empty>
            <div v-else class="divide-y divide-zinc-900">
              <template
                :key="competition.id"
                v-for="competition in formattedCompetitions"
              >
                <div
                  class="flex items-center space-x-5 py-4"
                  :class="competition?.removed ? ' animate-pulse' : ''"
                >
                  <div class="w-auto">
                    <div
                      class="rounded-lg h-12 w-12 flex items-center justify-center bg-gradient-to-br from-orange-600 to-orange-800"
                    >
                      <app-icon name="ball-pile" class="text-2xl"></app-icon>
                    </div>
                  </div>
                  <div class="w-auto">
                    <app-label :text="true" :label="$t('total_reward')">
                      <span class="text-xl text-gradient-primary -mt-2">
                        {{ $formatter.price(competition.total_reward_amount) }}
                      </span>
                    </app-label>
                  </div>
                  <div class="w-48">
                    <template
                      v-if="
                        $api.getEnumByID(
                          'competition_status',
                          competition.status
                        ).key == 'active'
                      "
                    >
                      <Countdown
                        type="small"
                        :display-parts="['days', 'hours', 'minutes', 'seconds']"
                        :target-date="competition.planned_finish_at"
                      ></Countdown>
                    </template>
                    <app-badge v-else color="default" class="text-xs">
                      {{
                        $api.getEnumByID(
                          'competition_status',
                          competition.status
                        ).string
                      }}
                    </app-badge>
                  </div>
                  <div class="flex-1">
                    <h2 class="font-bold text-sm">
                      {{ competition.title }}
                    </h2>
                    <small class="text-zinc-500">
                      <app-text-date
                        format="datetime"
                        :text="competition.planned_finish_at"
                      ></app-text-date>
                    </small>
                  </div>
                  <div
                    class="w-auto"
                    v-if="
                      $api.getEnumByID('competition_status', competition.status)
                        .key == 'active'
                    "
                  >
                    <app-button
                      :rounded="true"
                      @click="showUnpurchasedsTicket(competition)"
                      prefix-icon="ticket"
                      color="default"
                      suffix-icon="arrow-right"
                    >
                      Bilet Al
                      <span class="text-gradient-primary ml-2">{{
                        $formatter.price(competition.ticket_amount)
                      }}</span>
                    </app-button>
                  </div>
                  <div class="w-auto">
                    <app-button
                      :rounded="true"
                      @click="$router.push('/competition/' + competition.id)"
                      suffix-icon="arrow-right"
                    >
                      Çekilişi Görüntüle
                    </app-button>
                  </div>
                </div>
              </template>
            </div>
          </app-card>
        </main-module>
      </main-module-body>
    </main-module-main>
  </main-module>
  <UnpurchasedTickets
    v-if="active"
    :competition="active"
    ref="unpurchasedTickets"
  ></UnpurchasedTickets>
</template>
<script>
  import API from '@/utils/API';
  import module from './module';
  import Countdown from './Countdown.vue';
  import UnpurchasedTickets from './UnpurchasedTickets.vue';
  import Emitter from '@/utils/Emitter';

  export default {
    components: {
      Countdown,
      UnpurchasedTickets,
    },
    data() {
      return {
        loading: false,
        competitions: [],
        removedCompetitionIDs: [],
        active: null,
        errors: [],
        form: { ...module.form },
      };
    },
    computed: {
      formattedCompetitions() {
        return this.competitions.filter(
          (item) => !this.removedCompetitionIDs.includes(item.id)
        );
      },
      lastCompetition() {
        if (this.formattedCompetitions.length == 0) return null;
        return this.formattedCompetitions[0];
      },
    },
    created() {
      this.getCompetitions();
      this.listenEvents();
    },
    beforeUnmount() {
      Emitter.off(
        'competitionStatusChanged',
        this.handleCompetitionStatusChanged
      );
      Emitter.off(
        'competitionTicketPurchased',
        this.handleCompetitionTicketPurchased
      );
    },
    methods: {
      listenEvents() {
        Emitter.on(
          'competitionStatusChanged',
          this.handleCompetitionStatusChanged
        );
        Emitter.on(
          'competitionTicketPurchased',
          this.handleCompetitionTicketPurchased
        );
      },
      handleCompetitionStatusChanged(e) {
        let index = this.competitions.findIndex(
          (item) => item.id === e.competition.id
        );
        if (index == -1) return;
        this.competitions[index].status = e.competition.status;

        if (
          ['completed', 'canceled', 'passive'].includes(
            this.$api.getEnumByID('competition_status', e.competition.status)
              .key
          )
        ) {
          this.competitions[index].removed = true;
          setTimeout(() => {
            this.removedCompetitionIDs.push(e.competition.id);
          }, 5000);
        }
      },
      handleCompetitionTicketPurchased(e) {
        let index = this.competitions.findIndex(
          (item) => item.id === e.ticket.competition.id
        );
        if (index == -1) return;
        this.competitions[index].total_reward_amount =
          e.ticket.competition.total_reward_amount || null;
      },
      setActive(active) {
        this.active = active;
      },
      getCompetitions() {
        this.loading = true;
        this.$api.get(
          'competitions',
          {
            per_page: 50,
          },
          (response) => {
            this.competitions = response.data.data;
            this.errors = [];
            this.loading = false;
          },
          (code, errors) => {
            this.errors = errors;
            this.loading = false;
          }
        );
      },
      showUnpurchasedsTicket(competition) {
        this.setActive(competition);
        this.$nextTick(() => {
          this.$refs.unpurchasedTickets.show();
        });
      },
    },
  };
</script>
