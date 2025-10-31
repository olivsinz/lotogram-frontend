<template>
  <div
    v-if="!this.currentUser?.settings"
    @click="$router.push('/login')"
    class="flex items-center cursor-pointer space-x-1 bg-gradient-to-br from-zinc-950 to-zinc-800 rounded-full overflow-hidden px-2 h-12"
  >
    <div class="flex flex-col flex-1 pl-3 pr-1">
      <span class="font-medium text-sm">{{ $t("layout.auth.login") }}</span>
      <small
        class="font-uppercase text-zinc-200 inline-block -mt-0.5 tracking-wider font-light"
      >
        {{ $t("layout.auth.or_register") }}
      </small>
    </div>
    <div class="w-auto">
      <app-avatar :user="null" :size="36"></app-avatar>
    </div>
  </div>
  <template v-else>
    <el-popover trigger="hover" :width="180">
      <template #reference>
        <div
          class="flex items-center cursor-pointer space-x-1 bg-gradient-to-br from-zinc-950 to-zinc-800 rounded-full overflow-hidden px-2 h-12"
        >
          <div class="flex flex-col flex-1 pl-3 pr-1">
            <span class="font-medium text-sm"
              >{{ currentUser.first_name }} {{ currentUser.last_name }}</span
            >
            <small
              class="font-uppercase text-zinc-200 inline-block -mt-0.5 tracking-wider font-light"
            >
              <span v-if="loading"></span>
              <span v-else>{{
                $formatter.price(currentUser.balances.balance)
              }}</span>
            </small>
          </div>
          <div class="w-auto">
            <app-avatar :user="currentUser" :size="36"></app-avatar>
          </div>
        </div>
      </template>
      <div class="overflow-hidden bg-zinc-900">
        <template :key="sub.key" v-for="sub in navigation">
          <nav class="h-auto">
            <h1
              class="text-xs px-3 text-gray-500 mt-3 mb-2 dark:text-dark-400 tracking-wider uppercase truncate"
            >
              {{ $t("modules." + sub.key) }}
            </h1>
            <template v-for="item in sub.children">
              <router-link
                v-if="!item.action"
                :key="item.key"
                :to="item.path"
                class="group text-white transition-all hover:bg-zinc-950 border-l-2 border-transparent font-normal duration-500 flex items-center pl-3 py-2 text-sm"
                exact
              >
                <app-icon
                  class="w-9 transation-all duration-500"
                  :name="item.icon"
                ></app-icon>
                <span class="flex-1">
                  {{ $t("modules." + item.key) }}
                </span>
              </router-link>
            </template>
          </nav>
        </template>
        <a
          href="#"
          @click="logout"
          class="group text-white transition-all hover:bg-zinc-950 border-l-2 border-transparent font-normal duration-500 flex items-center pl-3 py-2 text-sm"
        >
          <app-icon
            class="w-9 transation-all duration-500"
            name="sign-out"
          ></app-icon>
          <span class="flex-1">
            {{ $t("logout") }}
          </span>
        </a>
      </div>
    </el-popover>
  </template>
</template>
<script>
import Modal from "@/components/app/Modal";
import Confirm from "@/components/app/Confirm.vue";
import { mapGetters } from "vuex";
import { UserMenu } from "@/constans/Menu";
import Emitter from "@/utils/Emitter";

export default {
  components: {
    Confirm,
    Modal,
  },
  data() {
    return {
      visible: false,
      errors: [],
      loading: false,
      wallet: null,
      navigation: UserMenu,
    };
  },
  computed: {
    ...mapGetters(["currentUser"]),
  },
  created() {},
  methods: {
    logout() {
      Emitter.emit("logout");
    },
  },
};
</script>