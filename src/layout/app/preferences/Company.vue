<template>
  <div class="px-6" v-if="currentUser.company">
    <div class="pb-2 pt-6 border-gray-100 mt-2 mb-2">
      <app-accordion>
        <template #header>
          <app-list-item
            :description="
              $t('component.preferences.company_details_description')
            "
            :label="$t('component.preferences.company_details')"
            icon="shop"></app-list-item>
        </template>
        <div class="px-1">
          <app-label
            :label="$t('component.preferences.company_name')"
            :text="currentUser.company.name">
            {{ currentUser.company.name }}
          </app-label>
          <app-label
            :label="$t('component.preferences.company_person')"
            :text="currentUser.company.person">
            {{ currentUser.company.person }}
          </app-label>
          <app-label
            :label="$t('component.preferences.company_phone')"
            :text="currentUser.company.phone">
            {{ currentUser.company.phone }}
          </app-label>
          <app-label
            :label="$t('component.preferences.company_email')"
            :text="currentUser.company.email">
            {{ currentUser.company.email }}
          </app-label>
          <app-label
            :label="$t('component.preferences.company_website')"
            :text="currentUser.company.website">
            {{ currentUser.company.website }}
          </app-label>
        </div>
      </app-accordion>
    </div>
    <app-divider class="my-4">{{ $t("services") }}</app-divider>
    <template v-for="item in currentUser.company.services">
      <div class="rounded-2xl border-2 border-gray-100 mb-4 pl-4 py-3">
        <app-accordion>
          <template #header>
            <div class="flex w-full gap-6 items-center">
              <div class="w-auto">
                <app-icon class="text-2xl" name="bell-concierge"></app-icon>
              </div>
              <div class="flex-1">
                <h2 class="text-md font-bold line-clamp-1">
                  {{ item.service.name }}
                </h2>
                <div class="flex flex-wrap">
                  <span
                    v-for="address in item.addresses"
                    class="mr-2 text-gray-500 dark:text-dark-400 font-normal">
                    {{ address.name }}
                  </span>
                </div>
              </div>
              <!--
              <div class="w-auto">
                <app-icon name="chevron-down"></app-icon>
              </div>
              -->
            </div>
          </template>
          <div>
            <div class="flex">
              <div class="flex-1">
                <div
                  v-for="address in item.addresses"
                  class="py-4 border-t border-gray-100 mb-3">
                  <h2 class="font-bold text-md mb-2">{{ address.name }}</h2>
                  <div class="flex gap-4">
                    <div class="flex-1">
                      <app-label
                        :text="true"
                        :label="$t('view.service.offer_price')">
                        <span v-if="address.offer_type == 'price'">
                          {{ address.offer_amount }}
                          {{ currentUser.currency.code }}
                        </span>
                        <span v-else> %{{ address.offer_amount }} </span>
                      </app-label>
                    </div>
                    <div class="flex-1">
                      <app-label
                        :text="true"
                        :label="$t('view.service.commission_price')">
                        <span v-if="address.commision_type == 'price'">
                          {{ address.commision_amount }}
                          {{ currentUser.currency.code }}
                        </span>
                        <span v-else> %{{ address.commision_amount }} </span>
                      </app-label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </app-accordion>
      </div>
    </template>

    <div class="flex flex-col mt-10">
      <app-button
        :rounded="true"
        size="lg"
        @click="ticketModalVisible = true"
        color="primary"
        suffix-icon="arrow-right">
        {{ $t("component.preferences.company_create_ticket_button") }}
      </app-button>
      <small class="mt-2 text-gray-500 dark:text-dark-400">{{
        $t("component.preferences.company_create_ticket_description")
      }}</small>
    </div>
  </div>
  <Modal size="medium" v-model="ticketModalVisible">
    <template #header>
      <div class="p-5 mt-7 sm:mt-0">
        <app-title icon="ticket">
          {{ $t("component.preferences.company_ticket_modal_title") }}
        </app-title>
      </div>
    </template>
    <div class="px-5 pb-5">
      <div class="mb-2 pb-5 grid sm:grid-cols-3 grid-cols-1 gap-4">
        <div
          @click="createTicket(item)"
          class="flex cursor-pointer hover:bg-gray-100 rounded-xl py-4 flex-col items-center justify-center"
          v-for="item in ticketSubjects">
          <app-icon class="text-3xl" :name="item.icon"></app-icon>
          <h2 class="mt-2 text-center">{{ item.name }}</h2>
        </div>
      </div>
      <small class="block text-gray-500 dark:text-dark-400">
        {{ $t("component.preferences.company_ticket_modal_description") }}
      </small>
    </div>
  </Modal>
</template>
<script>
import Emitter from "../../../utils/Emitter";
import Confirm from "./../../../components/app/Confirm";
import Modal from "./../../../components/app/Modal";
import PreferencesComponent from "./../../../mixins/PreferencesComponent";

export default {
  components: {
    Confirm,
    Modal,
  },
  props: {},
  data() {
    return {
      ticketModalVisible: false,
      ticketSubjects: {
        changeAddress: {
          icon: "address-book",
          name: this.$t(
            "component.preferences.company_ticket_change_detail_name"
          ),
          subject: this.$t(
            "component.preferences.company_ticket_change_detail_title"
          ),
          priority: "normal",
        },
        changeService: {
          icon: "bell-concierge",
          name: this.$t(
            "component.preferences.company_ticket_change_service_name"
          ),
          subject: this.$t(
            "component.preferences.company_ticket_change_service_title"
          ),
          priority: "normal",
        },
        changeDetail: {
          icon: "shop",
          name: this.$t(
            "component.preferences.company_ticket_change_address_name"
          ),
          subject: this.$t(
            "component.preferences.company_ticket_change_address_title"
          ),
          priority: "normal",
        },
      },
    };
  },
  computed: {},
  created() {},
  methods: {
    createTicket(item) {
      this.ticketModalVisible = false;
      Emitter.emit("createTicket", item);
    },
  },
  mixins: [PreferencesComponent],
};
</script>
