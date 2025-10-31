<template>
  <div
    ref="information-body"
    v-if="
      informations &&
      ((typeof informations === 'object' &&
        Object.keys(informations).length > 0) ||
        (Array.isArray(informations) && informations.length > 0))
    ">
    <div
      v-if="informations[0].key == 'guarded_endpoint'"
      class="rounded-xl mt-2 border border-indigo-100 bg-indigo-50 py-4 px-5 mb-2 relative">
      <div class="flex gap-5 items-center md:flex-row flex-col">
        <div class="w-auto">
          <app-icon
            class="text-3xl text-indigo-500"
            type="duotone"
            name="binary-lock"></app-icon>
        </div>
        <div class="flex-1">
          <h2 class="font-bold text-md text-indigo-700">
            {{ $t("component.information.guarded_title") }}
          </h2>
          <small class="text-indigo-500">
            {{ $t("component.information.guarded_description") }}
          </small>
          <small
            v-if="!currentUser.tfa_provider != 'authenticator'"
            class="text-indigo-500">
            {{ $t("component.information.guarded_no_tfa_description") }}
          </small>
        </div>
        <div class="w-auto">
          <app-button
            v-if="currentUser.tfa_provider == 'authenticator'"
            @click="$router.push('/verification?guarded=true')">
            {{ $t("component.information.guarded_verificate_button_text") }}
          </app-button>
          <app-button v-else @click="openPreferences">
            {{ $t("component.information.guarded_activate_button_text") }}
          </app-button>
        </div>
      </div>
    </div>
    <div
      v-else
      class="rounded-xl sm:mt-2 bg-red-50 py-4 sm:px-5 px-2 sm:mb-2 mb-4 relative">
      <div class="flex">
        <div class="flex-shrink-0 sm:pr-2">
          <app-icon
            name="siren"
            class="text-3xl text-red-600"
            type="duotone"></app-icon>
        </div>
        <div class="ml-3 mt-1">
          <h3 class="text-xs ml-2 uppercase text-red-400">
            {{ $t("component.information.title") }}
          </h3>
          <div class="mt-2 text-sm text-red-600">
            <template v-if="Array.isArray(informations)">
              <ul
                role="list"
                class="list-disc pl-5 space-y-1"
                v-for="item in informations">
                <li>{{ item.message }}</li>
              </ul>
            </template>
            <template v-else-if="typeof informations === 'object'">
              <p>
                {{ informations.message }}
              </p>
            </template>
          </div>
          <div class="absolute md:top-0 -top-2 md:right-0 -right-2 p-4">
            <div
              class="w-8 h-8 bg-red-100 rounded-full flex items-center cursor-pointer justify-center hover:bg-white hover:shadow-md"
              @click="clearErrors()">
              <app-icon name="times" class="text-red-900"></app-icon>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import Information from "@/mixins/Information";

export default {
  mixins: [Information]
};
</script>
