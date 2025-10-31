<template>
  <main-module class="z-20">
    <app-container>
      <div
        class="h-[70vh] min-h-[400px] py-20 flex items-center justify-center"
      >
        <div class="flex flex-col text-center space-y-5 p-10">
          <div>
            <Countdown
              :display-parts="['days', 'hours', 'minutes', 'seconds']"
              target-date="2024-03-01 00:00:00"
            ></Countdown>
          </div>
          <h2
            class="font-bold text-5xl whitespace-pre-line bg-gradient-to-r from-pink-600 to-indigo-400 inline-block text-transparent bg-clip-text"
          >
            {{ $t('view.home.slider_title') }}
          </h2>
          <span>{{ $t('view.home.slider_description') }}</span>
        </div>
      </div>
    </app-container>
    <div class="py-10 bg-zinc-950">
      <div class="text-center mb-10 md:px-0 px-5">
        <h2
          class="uppercase tracking-widest font-thin text-xl bg-gradient-to-r from-zinc-400 to-zinc-50 inline-block text-transparent bg-clip-text"
        >
          {{ $t('view.home.widget_ticket_title') }}
        </h2>
      </div>
      <TicketSlides></TicketSlides>
      <div class="text-center mt-10 whitespace-pre-line md:px-0 px-5">
        <span>{{ $t('view.home.widget_ticket_description') }}</span>
      </div>
    </div>
    <app-container
      :key="widget.key"
      v-for="(widget, index) in widgets"
      :index="index"
    >
      <div class="flex flex-col md:flex-row items-center space-x-10 p-20">
        <div
          :class="index % 2 === 0 ? 'order-1' : 'order-2'"
          class="md:flex-1 w-full flex items-center order-2"
        >
          <div
            class="flex flex-col text-center"
            :class="index % 2 === 0 ? 'md:text-right' : 'md:text-left'"
          >
            <h2 class="font-bold mb-4 text-3xl">
              {{ $t('view.home.widget_' + widget.key + '_title') }}
            </h2>
            <p class="text-zinc-500">
              {{ $t('view.home.widget_' + widget.key + '_description') }}
            </p>
          </div>
        </div>
        <div
          class="md:w-1/3 w-full flex justify-center order-1 pb-32 -mt-20 md:mt-0 md:pb-0"
          :class="
            index % 2 !== 0
              ? 'md:order-1 md:justify-end md:pr-20'
              : 'md:order-2 md:justify-start md:pl-20'
          "
        >
          <div
            :style="`background: ${widget.color[600]}`"
            class="ball z-10 overflow-hidden aspect-square rounded-full relative shadow-2xl transition-all duration-1000 md:w-40 w-1/2"
          >
            <div
              class="absolute top-0 right-0 bottom-0 left-0 flex items-center justify-center font-bold text-white text-lg md:text-6xl"
              :style="`
        background: radial-gradient(
            circle at 20% 20%,
            rgba(0, 0, 0, 0),
            rgba(0, 0, 0, 0.9)
          )
          `"
            >
              <app-icon
                class="text-6xl"
                type="duotone"
                :name="widget.icon"
              ></app-icon>
            </div>
          </div>
        </div>
      </div>
    </app-container>
    <app-container class="mt-10 md:px-0 px-5">
      <app-card>
        <div class="text-center">
          <h2
            class="uppercase mb-6 tracking-widest font-thin text-xl bg-gradient-to-r from-zinc-400 to-zinc-50 inline-block text-transparent bg-clip-text"
          >
            {{ $t('view.home.info_title') }}
          </h2>
          <a
            class="font-bold text-3xl mb-6 block"
            href="mailto: info@lotogram.org"
          >
            info@lotogram.org
          </a>
          <p class="text-zinc-500">{{ $t('view.home.info_description') }}</p>
        </div>
      </app-card>
    </app-container>
  </main-module>
  <Balls :background="true"></Balls>
</template>
<script>
  import Balls from '@/views/main/competition/Balls';
  import Countdown from '@/views/main/competition/Countdown';
  import TicketSlides from './TicketSlides';

  const tailwindColors = require('tailwindcss/colors');

  export default {
    components: {
      Balls,
      Countdown,
      TicketSlides,
    },
    data() {
      return {
        widgets: [
          {
            key: 'safety',
            icon: 'flashlight',
            color: tailwindColors.amber,
          },
          {
            key: 'happy',
            icon: 'gifts',
            color: tailwindColors.indigo,
          },
          {
            key: 'won',
            icon: 'ticket',
            color: tailwindColors.red,
          },
        ],
      };
    },
  };
</script>
<style scoped>
  .ball {
    text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.4);
    animation: roll 3s ease-in-out infinite;
  }
  @keyframes roll {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(10vh);
    }
    75% {
      transform: translateY(0);
    }
  }
</style>
