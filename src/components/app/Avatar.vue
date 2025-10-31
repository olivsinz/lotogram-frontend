<template>
  <div
    :style="[
      'height:' +
        size +
        'px; width:' +
        size +
        'px; font-size: ' +
        size / 2.4 +
        'px;',
      avatar
        ? 'background: url(' +
          avatar +
          ') no-repeat center center; background-size:cover;'
        : '',
    ]"
    :class="[
      className,
      'align-middle overflow-auto font-light inline-flex items-center uppercase justify-center rounded-full relative',
    ]">
    <template v-if="$slots.default">
      <slot></slot>
    </template>
    <template v-else>
      <template v-if="!avatar">
        <span class="text-white" v-if="labelFirstLetters">
          {{ labelFirstLetters }}
        </span>
        <app-icon v-else name="user" type="light" class="text-white"></app-icon>
      </template>
      <div
        v-if="isOnline"
        class="absolute z-10 right-0 bottom-0 w-3 h-3 bg-green-600 rounded-full border-2 border-white"></div>
    </template>
  </div>
</template>
<script>
import { mapGetters } from "vuex";

export default {
  props: {
    size: {
      required: false,
      default: 36,
    },
    user: {
      required: true,
    },
    isOnline: {
      required: false,
      default: false,
    },
  },
  data() {
    return {
      sets: [
        {
          className: "set-1",
          colors: ["from-yellow-800", "to-yellow-950"],
          chars: ["A", "B", "C"],
        },
        {
          className: "set-2",
          colors: ["from-purple-800", "to-purple-950"],
          chars: ["Ç", "D", "E"],
        },
        {
          className: "set-3",
          colors: ["from-sky-800", "to-sky-950"],
          chars: ["F", "G", "I", "İ"],
        },
        {
          className: "set-4",
          colors: ["from-violet-800", "to-violet-950"],
          chars: ["J", "K", "L"],
        },
        {
          className: "set-5",
          colors: ["from-red-800", "to-red-950"],
          chars: ["M", "N"],
        },
        {
          className: "set-6",
          colors: ["from-green-800", "to-green-950"],
          chars: ["O", "Ö", "P", "R"],
        },
        {
          className: "set-7",
          colors: ["from-zinc-800", "to-zinc-950"],
          chars: ["S", "Ş", "T"],
        },
        {
          className: "set-8",
          colors: ["from-orange-800", "to-orange-950"],
          chars: ["U", "Ü", "V"],
        },
        {
          className: "set-9",
          colors: ["from-indigo-800", "to-indigo-950"],
          chars: ["Y", "Z"],
        },
        {
          className: "set-10",
          colors: ["from-zinc-800", "to-zinc-950"],
          chars: ["W", "Q"],
        },
      ],
    };
  },
  computed: {
    ...mapGetters(["currentUser"]),
    className() {
      if (!this.user || !this.user.first_name) {
        return "bg-gradient-to-br from-gray-400 to-gray-400";
      }
      let parts = this.user.first_name.split(" ");
      let set = this.sets.find((item) =>
        item.chars.includes(parts[0][0].toUpperCase())
      );
      if (set) {
        return "bg-gradient-to-br " + set.colors[0] + " " + set.colors[1];
      }
      return "bg-gradient-to-br from-gray-400 to-gray-400";
    },
    apiEndpoint() {
      return process.env.VUE_APP_API_ENDPOINT;
    },
    labelFirstLetters() {
      if (!this.user || !this.user.first_name) {
        return false;
      }
      let parts = this.user.first_name.split(" ");
      let label = parts[0][0];
      if (parts[1]) {
        label += parts[1][0];
      }
      return label;
    },
    avatar() {
      if (this.user && this.user.avatar && this.user.avatar.id) {
        return (
          this.apiEndpoint +
          "files/" +
          this.user.avatar.id +
          "?type=sm&api_token=" +
          this.currentUser.api_token
        );
      } else return false;
    },
  },
};
</script>
