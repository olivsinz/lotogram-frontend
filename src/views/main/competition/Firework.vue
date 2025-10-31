<template>
  <Teleport to="body">
    <div
      v-if="visible"
      class="fixed z-50 top-0 left-0 right-0 bottom-0 bg-black bg-opacity-70 flex items-center justify-center"
    >
      <div>
        <div class="flex flex-col space-y-5 z-50 relative">
          <h2 class="font-bold text-3xl">Çekilişi Kazandınız</h2>
          <small class="text-gray-500"
            >Tebrikler çekiliş kazandınız, şansınızı denemekten asla
            vazgeçmeyin.</small
          >
          <Ticket v-if="details?.ticket" :ticket="details.ticket"></Ticket>
          <div class="flex flex-col space-y-5">
            <app-button
              @click="hide"
              :fulled="true"
              :rounded="true"
              color="default"
              >{{ $t("close") }}</app-button
            >
          </div>
        </div>
        <div class="firework"></div>
      </div>
    </div>
  </Teleport>
</template>
<script>
import Ticket from "@/views/main/competition/Ticket";
import Emitter from "@/utils/Emitter";
import { mapGetters } from "vuex";

export default {
  components: {
    Ticket,
  },
  data() {
    return {
      details: null,
      visible: false,
    };
  },
  computed: {
    ...mapGetters(["currentUser"]),
  },
  created() {
    this.listenEvents();
  },
  beforeUnmount() {
    Emitter.off("competitionTicketWon", this.competitionTicketWon);
  },
  methods: {
    competitionTicketWon(e) {
      if (!this.currentUser?.id) return;
      if (e.ticket.user.id != this.currentUser.id) return;
      this.details = { ...e };
      this.show();
    },
    listenEvents() {
      Emitter.on("competitionTicketWon", this.competitionTicketWon);
    },
    show() {
      this.visible = true;
    },
    hide() {
      this.visible = false;
      this.details = null;
    },
  },
};
</script>
<style>
@keyframes firework {
  0% {
    transform: translate(-50%, 60vh);
    width: 0.5vmin;
    opacity: 1;
  }
  50% {
    width: 0.5vmin;
    opacity: 1;
  }
  100% {
    width: 45vmin;
    opacity: 0;
  }
}
.firework,
.firework::before,
.firework::after {
  --top: 60vh;
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 0.5vmin;
  aspect-ratio: 1;
  background:
    /* random backgrounds */ radial-gradient(
        circle,
        green 0.2vmin,
        #0000 0
      )
      50% 00%,
    radial-gradient(circle, green 0.3vmin, #0000 0) 00% 50%,
    radial-gradient(circle, green 0.5vmin, #0000 0) 50% 99%,
    radial-gradient(circle, green 0.2vmin, #0000 0) 99% 50%,
    radial-gradient(circle, green 0.3vmin, #0000 0) 80% 90%,
    radial-gradient(circle, green 0.5vmin, #0000 0) 95% 90%,
    radial-gradient(circle, green 0.5vmin, #0000 0) 10% 60%,
    radial-gradient(circle, green 0.2vmin, #0000 0) 31% 80%,
    radial-gradient(circle, green 0.3vmin, #0000 0) 80% 10%,
    radial-gradient(circle, green 0.2vmin, #0000 0) 90% 23%,
    radial-gradient(circle, green 0.3vmin, #0000 0) 45% 20%,
    radial-gradient(circle, green 0.5vmin, #0000 0) 13% 24%;
  background-size: 0.5vmin 0.5vmin;
  background-repeat: no-repeat;
  animation: firework 2s infinite;
}

.firework::before {
  transform: translate(-50%, -50%) rotate(25deg) !important;
}

.firework::after {
  transform: translate(-50%, -50%) rotate(-37deg) !important;
}
</style>