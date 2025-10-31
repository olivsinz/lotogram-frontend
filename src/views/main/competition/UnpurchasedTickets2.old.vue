<template>
  <Modal v-model="visible">
    <template #header>
      <div class="p-5">
        <app-title :description="$t('view.competition.unpurchased_tickets')">{{
          $t("view.competition.unpurchased_tickets")
        }}</app-title>
      </div>
    </template>
    <div class="p-5">
      <div class="grid grid-cols-2 gap-5">
        <Ticket :ticket="ticket" :key="ticket.id" v-for="ticket in tickets">
          <app-button
            :class="ticketIsSelected(ticket) ? 'opacity-40' : ''"
            @click="
              ticketIsSelected(ticket)
                ? unSelectTicket(ticket)
                : selectTicket(ticket)
            "
            :fulled="true"
          >
            {{ ticketIsSelected(ticket) ? $t("unselect") : $t("select") }}
          </app-button>
        </Ticket>
      </div>
    </div>
    <template #footer>
      <div class="p-5 flex flex-col space-y-3">
        <div>
          <app-label
            :label="$t('view.competition.selected_tickets_total')"
            :description="
              $t('view.competition.selected_tickets_count_description', { count: 2 })
            "
            :text="true"
          >
            <span
              class="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-indigo-400 inline-block text-transparent bg-clip-text"
              >{{ selectedTicketsTotal }}₺</span
            >
          </app-label>
        </div>
        <app-button :fulled="true">
          {{ $t("buy") }}
        </app-button>
      </div>
    </template>
  </Modal>
</template>
<script>
import Modal from "@/components/app/Modal.vue";
import Ticket from "./Ticket.vue";
import module from "./module";

export default {
  components: {
    Ticket,
    Modal,
  },
  data() {
    return {
      visible: false,
      selectedTickets: [],
      tickets: [],
    };
  },
  computed: {
    selectedTicketsTotal() {
      return this.selectedTickets.reduce((acc, ticket) => {
        return parseFloat(acc) + parseFloat(ticket.amount);
      }, 0);
    },
  },
  created() {
    this.setTickets();
  },
  methods: {
    show() {
      this.visible = true;
    },
    hide() {
      this.visible = false;
    },
    setTickets() {
      this.tickets = [];
      for (let i = 0; i < 10; i++) {
        this.tickets.push({ id: i, ...module.getRandomTicket() });
      }
    },
    selectTicket(ticket) {
      this.selectedTickets.push(ticket);
    },
    unSelectTicket(ticket) {
      this.selectedTickets = this.selectedTickets.filter(
        (t) => t.id !== ticket.id
      );
    },
    ticketIsSelected(ticket) {
      return this.selectedTickets.find((t) => t.id === ticket.id);
    },
  },
};
</script>
