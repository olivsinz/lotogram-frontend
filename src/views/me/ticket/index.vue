<template>
  <app-module>
    <app-module-header></app-module-header>
    <app-module-main>
      <app-module-body>
        <app-list :url="`me/tickets`">
          <template v-slot="scope">
            <div
              class="flex md:flex-row flex-col space-y-5 md:space-y-0 md:space-x-5 space-x-0 items-stretch rounded-lg p-5 bg-zinc-900 mb-5"
            >
              <div class="flex-1 flex flex-col space-y-3 items-stretch">
                <div class="flex-1">
                  <app-badge color="default" class="text-xs inline-flex">
                    {{
                      $api.getEnumByID(
                        "competition_status",
                        scope.row.competition.status
                      ).string
                    }}
                  </app-badge>
                </div>
                <div class="h-auto">
                  <h2 class="font-bold text-sm">
                    {{ scope.row.competition.title }}
                  </h2>
                </div>
                <div class="h-auto">
                  <app-label :text="true" :label="$t('total_reward')">
                    <span class="text-xl text-gradient-primary">
                      {{
                        $formatter.price(
                          scope.row.competition.total_reward_amount
                        )
                      }}
                    </span>
                  </app-label>
                </div>
                <div class="h-auto flex items-end">
                  <small class="text-zinc-500">
                    <app-text-date
                      format="datetime"
                      :text="scope.row.competition.planned_finish_at"
                    ></app-text-date>
                  </small>
                </div>
              </div>
              <div class="flex-1">
                <Ticket :ticket="scope.row"></Ticket>
                <app-button
                  @click="
                    $router.push('/competition/' + scope.row.competition.id)
                  "
                  suffix-icon="arrow-right"
                  color="default"
                  class="mt-4"
                  :fulled="true"
                  >{{ $t("view.my_ticket.go_to") }}</app-button
                >
              </div>
            </div>
          </template>
        </app-list>
      </app-module-body>
    </app-module-main>
  </app-module>
</template>
<script>
import Ticket from "@/views/main/competition/Ticket.vue";

export default {
  components: {
    Ticket,
  },
  data() {
    return {};
  },
  created() {
    // this.$api.get(
    //   `competitions/7df44722-13fb-48a5-9b06-3d4202b28f1e`,
    //   {},
    //   (response) => {},
    //   () => {}
    // );
    // this.$api.post(
    //   `competitions/tickets`,
    //   {
    //     ticket: {
    //       id: "d68bbe24-f4cc-4ab9-97c2-b9cac3ddbc3b",
    //     },
    //     amount: "10",
    //   },
    //   (response) => {
    //     compatition;
    //   },
    //   () => {}
    // );
  },
};
</script>
