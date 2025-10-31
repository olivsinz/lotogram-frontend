<template>
  <aside>
    <nav>
      <template v-for="main in menu">
        <h5
          class="uppercase tracking-wider text-gray-500 dark:text-dark-400 text-xs mb-2">
          {{ $t("component.preferences." + main.key + "") }}
        </h5>
        <ul>
          <li
            v-for="item in main.children"
            :key="item.key"
            :class="[
              item.key === activeMenu
                ? userStatus == 'user' ? 'text-red-600 bg-red-200  dark:bg-red-900 bg-opacity-50 dark:bg-opacity-25 dark:text-white' : 'text-indigo-600 bg-indigo-200  dark:bg-indigo-900 bg-opacity-50 dark:bg-opacity-25 dark:text-white'
                : 'text-gray-900 dark:text-white hover:bg-gray-100 hover:bg-opacity-50 hover:text-black',
              'group cursor-pointer transition-all font-normal duration-500 flex items-center px-4 py-2 text-sm last:mb-4',
              userStatus == 'user' ? 'rounded-none' : 'rounded-lg'
            ]"
            @click="setActive(item.key)">
            <app-icon
              type="duotone"
              :name="item.icon"
              :class="[
                item.key === activeMenu
                  ? userStatus == 'user' ? 'text-red-500 dark:text-white group-hover:text-red-600' : 'text-indigo-500 dark:text-white group-hover:text-indigo-600'
                  : userStatus == 'user' ? 'text-gray-400 group-hover:text-red-500 dark:text-gray-300 dark:group-hover:text-gray-200' : 'text-gray-400 group-hover:text-indigo-500 dark:text-gray-300 dark:group-hover:text-gray-200',
                'flex-shrink-0 -ml-1 mr-5 text-lg',
              ]"></app-icon>
            <span
              class="truncate"
              :class="[
                item.key === activeMenu
                  ? userStatus == 'user' ? 'text-red-700 dark:text-white' : 'text-indigo-700 dark:text-white'
                  : '',
              ]">
              {{ $t("component.preferences." + item.key) }}
            </span>
          </li>
        </ul>
      </template>
    </nav>
  </aside>
</template>
<script>
export default {
  props: {
    userStatus:{
      required: false,
    },
    modelValue: {
      required: true,
    },
    menu: {
      required: true,
    },
  },
  data() {
    return {};
  },
  created() {},
  computed: {
    activeMenu: {
      get() {
        return this.modelValue;
      },
      set(value) {
        this.$emit("update:modelValue", value);
      },
    },
  },
  methods: {
    setActive(key) {
      window.scrollTo(0, 0);
      this.activeMenu = key;
      this.$router.push({
        path: this.$route.fullPath,
        query: {
          tab: key,
        },
      });
    },
    logout() {
      Emitter.emit("logout");
    },
  },
};
</script>
