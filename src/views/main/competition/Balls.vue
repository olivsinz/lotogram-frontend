<template>
  <div
    class="fixed top-0 left-0 right-0 bottom-0 transition-all duration-1000 z-10"
    :class="
      visible
        ? 'from-black to-indigo-800 bg-gradient-to-br'
        : 'from-black to-zinc-900 bg-gradient-to-br'
    "
  >
    <template v-for="(ball, index) in balls" :key="index">
      <div
        :class="[
          !visible ? 'opacity-0' : 'opacity-90',
          background ? 'background' : '',
        ]"
        class="ball z-10 overflow-hidden shadow-md aspect-square rounded-full absolute md:w-[9vw] w-[15vw]"
        :style="{
          left: ball.left + 'px',
          top: ball.top + 'px',
          animationDelay: ball.delay + 's',
          background: ball.colors.ligher || '#000',
        }"
        :data-number="index + 1"
      >
        <div
          class="absolute top-0 right-0 bottom-0 left-0 flex items-center justify-center font-bold text-white text-[200%]"
          :style="`
        background: radial-gradient(
            circle at 50% 50%,
            rgba(0, 0, 0, 0),
            ${ball.colors.darker || '#000'}
          )
          `"
        >
          {{ index + 1 }}
        </div>
      </div>
    </template>
  </div>
</template>
<script>
const tailwindColors = require("tailwindcss/colors");

export default {
  props: {
    background: {
      required: false,
      default: false,
    },
  },
  data() {
    return {
      visible: true,
      ticketNumbers: [3, 16, 21, 47, 61, 85],
      selectedBalls: [],
      balls: [],
      coloredBG: false,
    };
  },
  computed: {
    colors() {
      let colors = [];
      let tColors = [
        tailwindColors.blue,
        tailwindColors.pink,
        tailwindColors.purple,
        tailwindColors.indigo,
        tailwindColors.green,
        tailwindColors.red,
        tailwindColors.orange,
        tailwindColors.lime,
        tailwindColors.indigo,
      ];
      Object.keys(tColors).forEach((group) => {
        colors.push({
          label: group,
          colors: tColors[group],
        });
      });
      return colors;
    },
    ticketBalls() {
      let ticketBalls = [];
      this.ticketNumbers.forEach((number) => {
        ticketBalls.push({
          ...this.balls.find((ball) => ball.number == number),
        });
      });
      return ticketBalls;
    },
  },
  mounted() {
    this.createBalls();
  },
  created() {},
  methods: {
    setColoredBG(bool) {
      this.coloredBG = bool;
    },
    hide() {
      this.visible = false;
    },
    createBalls() {
      for (let i = 0; i <= 60; i++) {
        const initialPositionX = Math.random() * window.innerWidth;
        const initialPositionY = Math.random() * window.innerHeight;
        const delay = Math.random() * 4;
        const randomColor =
          this.colors[Math.floor(Math.random() * this.colors.length)];
        this.balls.push({
          left: initialPositionX - 40,
          top: -200,
          delay: delay,
          colors: {
            ligher: randomColor.colors[500],
            darker: randomColor.colors[950],
          },
          number: i,
        });
      }
      this.$emit("create", this.balls);
    },
  },
};
</script>
<style scoped>
.ball {
  text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.4);
  animation: roll 4s ease-in-out infinite;
}
.ball.background {
  animation: roll 6s ease-in-out infinite;
}
@keyframes roll {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(130vh);
  }
  75% {
    transform: translateY(0);
  }
}

@keyframes rollto {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(130vh);
  }
  75% {
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .ball {
    animation: rollto 6s ease-in-out infinite;
  }
  .ball.background {
    animation: rollto 12s ease-in-out infinite;
  }
}
</style>
