<template>
  <!-- <div
    class="p-1 bg-gradient-to-br relative rounded-lg to-indigo-500 via-orange-500 from-blue-500 overflow-hidden"
  >
    <div
      class="aspect-[2/1] bg-zinc-950 bg-opacity-90 flex flex-col relative overflow-hidden rounded-lg"
    >
      <div
        class="flex flex-1 items-center space-x-5 rounded-lg p-5 relative z-10"
      >
        <div class="flex-1">
          <h2>
            <span
              class="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-indigo-400 inline-block text-transparent bg-clip-text"
              >{{ ticket.amount }}₺</span
            >
          </h2>
          <div class="grid mt-4 grid-cols-7">
            <div :key="item" v-for="item in ticket.number.split('-')">
              <span class="text-3xl">{{ item }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="h-auto p-3 relative z-10" v-if="$slots.default">
        <slot></slot>
      </div>
      <div class="absolute -right-2 -bottom-2">
        <app-icon
          class="text-9xl text-zinc-900 opacity-80"
          type="duotone"
          name="ball-pile"
        ></app-icon>
      </div>
    </div>
  </div> -->
  <div
    class="ticket relative w-full rounded-xl flex items-stretch bg-zinc-900 p-2"
  >
    <div
      class="flex-1 bg-gradient-to-br to-indigo-500 via-orange-500 from-blue-500 p-1"
    >
      <div
        class="flex aspect-[2/1] bg-zinc-900 items-center space-x-5 py-5 relative z-10"
      >
        <div
          class="flex flex-1 items-center space-x-5 rounded-lg p-5 relative z-10"
        >
          <div class="flex-1">
            <h2>
              <span
                class="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-indigo-400 inline-block text-transparent bg-clip-text"
                >{{ ticket.amount }}₺</span
              >
            </h2>
            <div class="grid mt-4 grid-cols-7">
              <div :key="item" v-for="item in ticket.number.split('-')">
                <span class="text-3xl">{{ item }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="mt-4" v-if="$slots.default">
    <slot></slot>
  </div>
</template>
<script>
  export default {
    props: {
      ticket: {
        required: true,
      },
    },
    data() {
      return {};
    },
  };
</script>
<style>
  .ticket:before,
  .ticket:after {
    content: '';
    position: absolute;
    bottom: 5px;
    width: 6px;
    top: 5px;
  }

  .ticket:before {
    left: -5px;
    background: radial-gradient(
        circle,
        transparent,
        transparent 50%,
        #18181b 50%,
        #18181b 100%
      ) -8px -7px/16px 16px repeat-y;
  }

  .ticket:after {
    right: -5px;
    background: radial-gradient(
        circle,
        transparent,
        transparent 50%,
        #18181b 50%,
        #18181b 100%
      ) -2px -7px/16px 16px repeat-y;
  }
</style>
