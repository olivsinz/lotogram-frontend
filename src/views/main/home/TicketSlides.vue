<template>
  <div
    ref="marqueeContainer"
    class="whitespace-nowrap overflow-hidden relative w-full max-w-[100vw] block"
  >
    <div v-for="(item, index) in 10" :key="index" class="inline-block w-96 p-3">
      <Ticket :ticket="getRandomTicket()"></Ticket>
    </div>
  </div>
</template>

<script>
import Ticket from "@/views/main/competition/Ticket";
import module from "@/views/main/competition/module";

export default {
  components: {
    Ticket,
  },
  data() {
    return {
      scrollSpeed: 2,
    };
  },
  mounted() {
    this.startScrolling();
  },
  beforeUnmount() {
    this.stopScrolling();
  },
  methods: {
    getRandomTicket: module.getRandomTicket,
    startScrolling() {
      const marqueeContainer = this.$refs.marqueeContainer;
      let lastTime = 0;
      const animateScroll = (currentTime) => {
        if (!marqueeContainer) return;
        const elapsedTime = currentTime - lastTime;
        if (elapsedTime > 30) {
          marqueeContainer.scrollLeft += this.scrollSpeed;
          lastTime = currentTime;
        }
        requestAnimationFrame(animateScroll);
      };
      requestAnimationFrame(animateScroll);
    },
    stopScrolling() {
      // Scroll işlemini durdurmak için herhangi bir işlem gerekmez, çünkü requestAnimationFrame kullanıyoruz
    },
  },
};
</script>
