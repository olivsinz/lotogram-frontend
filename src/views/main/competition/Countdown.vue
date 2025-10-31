<template>
  <div class="inline-flex" v-if="countdownVisible">
    <template v-if="type == 'standard'">
      <div class="inline-flex space-x-3">
        <div class="text-center" :key="part" v-for="part in displayParts">
          <h2 class="text-4xl font-bold font-mono">{{ countdown[part] }}</h2>
          <small class="uppercase text-zinc-400">{{
            $t("component.countdown." + part)
          }}</small>
        </div>
      </div>
    </template>
    <template v-else-if="type == 'small'">
      <div class="inline-flex space-x-3">
        <div
          class="text-center flex flex-col space-y-1"
          :key="part"
          v-for="part in displayParts"
        >
          <h2 class="text-lg font-thin font-mono">{{ countdown[part] }}</h2>
          <small class="uppercase text-xs text-zinc-400 block">{{
            $t("component.countdown." + part)
          }}</small>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import moment from "moment";

export default {
  props: {
    type: {
      default: "standard",
      required: false,
    },
    targetDate: {
      required: false,
      default: () => {
        return new Date(new Date().getTime() + 5000).toString();
      },
    },
    displayParts: {
      required: false,
      default: ["hours", "minutes", "seconds"],
    },
  },
  data() {
    return {
      countdownVisible: false,
      countdown: {
        days: null,
        hours: null,
        minutes: null,
        seconds: null,
      },
      countdownFinished: false,
      countdownInterval: null,
    };
  },
  methods: {
    hideCountdown() {
      this.countdownVisible = false;
    },
    updateCountdown() {
      if (this.countdownFinished) {
        clearInterval(this.countdownInterval);
        return;
      }
      this.countdownVisible = true;
      const currentDate = moment();
      const targetDate = moment(this.targetDate);
      const difference = targetDate.diff(currentDate);

      if (difference > 0) {
        const duration = moment.duration(difference);
        const days = Math.floor(duration.asDays());
        const hours = duration.hours().toString().padStart(2, "0");
        const minutes = duration.minutes().toString().padStart(2, "0");
        const seconds = duration.seconds().toString().padStart(2, "0");

        this.countdown = {
          days: days,
          hours: hours,
          minutes: minutes,
          seconds: seconds,
        };
      } else {
        this.countdownFinished = true;
        this.$emit("finish");
      }
    },
  },
  mounted() {
    this.updateCountdown();
    this.countdownInterval = setInterval(this.updateCountdown, 1000);
  },
};
</script>
