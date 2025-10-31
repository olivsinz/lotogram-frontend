<template>
  <nav
    class="bg-black md:bg-opacity-90 bg-opacity-70 backdrop-blur-xl border-gray-100 z-30 md:sticky relative top-0"
  >
    <div class="max-w-screen-xl mx-auto p-5">
      <div class="w-full hidden md:block">
        <ul class="flex space-x-5 items-center">
          <li class="w-auto">
            <router-link to="/">
              <img class="md:h-10 h-8" src="/assets/img/logo.png" alt="Logo" />
            </router-link>
          </li>
          <li class="flex-1 pl-10">
            <!-- <ul>
              <li class="inline-flex">
                <span
                  class="hover:bg-zinc-900 rounded-md h-10 flex items-center px-3 cursor-pointer"
                  @click="$router.push('/competition')"
                >
                  <app-icon name="ball-pile" class="mr-3"></app-icon>
                  <span>Tüm Çekilişler</span>
                </span>
              </li>
            </ul> -->
          </li>
          <li class="w-auto">
            <Notifications>
              <template #reference>
                <div
                  class="h-12 aspect-square flex items-center justify-center rounded-full cursor-pointer"
                >
                  <app-icon class="" name="bell"></app-icon>
                </div>
              </template>
            </Notifications>
          </li>
          <li class="w-auto">
            <Auth></Auth>
          </li>
        </ul>
      </div>
      <div class="w-full flex flex-col md:hidden">
        <div>
          <ul class="flex space-x-2 items-center">
            <li class="flex-1" @click="$router.push('/')">
              <img class="md:h-10 h-8" src="/assets/img/logo.png" alt="Logo" />
            </li>
            <li class="w-auto">
              <Auth></Auth>
            </li>
          </ul>
        </div>
        <div class="mt-4 rounded-full border-2 border-purple-600">
          <Notifications>
            <template #reference>
              <div
                class="h-12 aspect-square flex items-center justify-center rounded-full cursor-pointer"
              >
                <app-icon class="" name="bell"></app-icon>
              </div>
            </template>
          </Notifications>
        </div>
      </div>
    </div>
  </nav>
</template>
<script>
import Notifications from "./Notifications";
import Auth from "./Auth";

export default {
  components: {
    Notifications,
    Auth,
  },
  data() {
    return {};
  },
  methods: {},
};
</script>
