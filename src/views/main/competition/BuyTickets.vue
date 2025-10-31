<template>
  <!-- Desktop Modal -->
  <div 
    v-if="visible" 
    class="fixed inset-0 z-50 flex items-center justify-center bg-modalBackdrop backdrop-blur-sm"
    @click.self="handleClose"
  >
    <div class="bg-white rounded-[20px] max-w-lg w-full max-h-[90vh] overflow-y-auto">
      <!-- Step 1: Select Ticket Type -->
      <div v-if="currentStep === 'selectType'">
        <div class="bg-neutral50 rounded-t-[20px] py-4.5 px-4 flex flex-row items-center">
          <h1 class="text-darkOne text-base font-semibold w-full text-center">
            {{ $t('view.competition.select_ticket_type') }}
          </h1>
          <button
            @click="handleClose"
            class="bg-white flex justify-center items-center rounded-full cursor-pointer w-7.5 h-7.5 p-[1px]"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="bg-white p-4 flex flex-row border border-neutral100 border-y-0">
          <div class="space-y-4 w-full">
            <!-- Random Tickets Option -->
            <div
              @click="selectTicketType('random')"
              :class="[
                'flex items-center justify-between p-4 rounded-full border-2 cursor-pointer transition-all',
                selectedType === 'random' ? 'border-gold' : 'border-neutral100'
              ]"
            >
              <div class="flex items-center gap-3">
                <div
                  :class="[
                    'p-4.5 rounded-full',
                    selectedType === 'random' 
                      ? 'bg-gradient-to-l from-gradiantStart to-gradiantEnd text-white'
                      : 'bg-neutral100 text-neutral500'
                  ]"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M18.3337 8.95898C18.6753 8.95898..." fill="currentColor" />
                  </svg>
                </div>
                <span class="label font-semibold">{{ $t('view.competition.random_tickets') }}</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="price font-bold">{{ $formatter.price(competition.ticket_amount) }}</span>
                <span class="radio w-5 h-5 border-2 rounded-full flex items-center justify-center"
                  :class="selectedType === 'random' ? 'border-gold' : 'border-gray-400'">
                  <span 
                    v-if="selectedType === 'random'"
                    class="dot w-2.5 h-2.5 rounded-full bg-gradient-to-l from-gradiantStart to-gradiantEnd"
                  ></span>
                </span>
              </div>
            </div>

            <!-- Ready Tickets Option -->
            <div
              @click="selectTicketType('ready')"
              :class="[
                'flex items-center justify-between p-4 rounded-full border-2 cursor-pointer transition-all',
                selectedType === 'ready' ? 'border-gold' : 'border-neutral100'
              ]"
            >
              <div class="flex items-center gap-3">
                <div
                  :class="[
                    'p-4.5 rounded-full',
                    selectedType === 'ready' 
                      ? 'bg-gradient-to-l from-gradiantStart to-gradiantEnd text-white'
                      : 'bg-neutral100 text-neutral500'
                  ]"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M18.3337 8.95898C18.6753 8.95898..." fill="currentColor" />
                  </svg>
                </div>
                <span class="label font-semibold">{{ $t('view.competition.ready_tickets') }}</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="price font-bold">{{ $formatter.price(competition.ticket_amount) }}</span>
                <span class="radio w-5 h-5 border-2 rounded-full flex items-center justify-center"
                  :class="selectedType === 'ready' ? 'border-gold' : 'border-gray-400'">
                  <span 
                    v-if="selectedType === 'ready'"
                    class="dot w-2.5 h-2.5 rounded-full bg-gradient-to-l from-gradiantStart to-gradiantEnd"
                  ></span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-white p-4 flex flex-row border-dashed border border-neutral100">
          <button
            @click="proceedToQuantity"
            :disabled="!selectedType"
            class="flex flex-row gap-2 items-center justify-center bg-gradient-to-l from-gradiantStart to-gradiantEnd p-4.5 rounded-full text-base font-bold uppercase text-white w-full cursor-pointer disabled:opacity-50"
          >
            {{ $t('next') }}
          </button>
        </div>

        <div class="flex flex-col gap-1 p-4 items-center">
          <p class="text-base font-semibold text-neutral500">{{ $t('please_note') }}:</p>
          <p class="w-2/3 text-base font-normal text-neutral500 text-center">
            {{ $t('view.competition.minimum_tickets_note') }}
          </p>
        </div>
      </div>

      <!-- Step 2: Select Quantity (for random tickets) -->
      <div v-if="currentStep === 'selectQuantity'">
        <div class="bg-neutral50 rounded-t-[20px] py-4.5 px-4 flex flex-row items-center">
          <button
            @click="goBackToType"
            class="bg-white flex justify-center items-center rounded-full cursor-pointer w-7.5 h-7.5 px-2"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 class="text-darkOne text-base font-semibold w-full text-center">
            {{ $t('view.competition.select_tickets') }}
          </h1>
        </div>

        <div class="bg-white p-4 flex flex-col border border-neutral100 border-y-0">
          <div class="flex items-center justify-between border border-neutral200 rounded-full overflow-hidden w-full p-2">
            <div class="px-6 pl-5 py-3 font-semibold text-base text-neutral900">
              {{ String(quantity).padStart(2, '0') }}
            </div>
            <div class="flex">
              <button
                @click="decrementQuantity"
                class="px-9 py-2.5 bg-neutral100 text-neutral900 hover:bg-gray-300 transition font-bold text-lg cursor-pointer"
              >
                -
              </button>
              <button
                @click="incrementQuantity"
                class="px-9 py-2.5 ml-2 bg-neutral100 text-neutral900 hover:bg-gray-300 transition font-bold text-lg cursor-pointer rounded-r-full"
              >
                +
              </button>
            </div>
          </div>

          <div class="flex items-center justify-between text-lg font-bold mt-16">
            <span class="text-darkOne font-semibold text-lg">{{ $t('total_value') }}</span>
            <span class="text-darkOne font-semibold text-lg">
              {{ $formatter.price(totalValue) }}
            </span>
          </div>
        </div>

        <div class="bg-white p-4 flex flex-row border-dashed border border-neutral100">
          <button
            @click="proceedToPayment"
            :disabled="loading"
            class="flex flex-row gap-2 items-center justify-center bg-gradient-to-l from-gradiantStart to-gradiantEnd p-4.5 rounded-full text-base font-bold uppercase text-white w-full cursor-pointer disabled:opacity-50"
          >
            <span v-if="loading">{{ $t('processing') }}...</span>
            <span v-else>{{ $t('buy_now') }}</span>
          </button>
        </div>
      </div>

      <!-- Step 3: Success -->
      <div v-if="currentStep === 'success'">
        <div class="bg-white rounded-t-[20px] pt-8 pb-5 flex flex-col border border-neutral100 border-y-0 justify-center items-center">
          <!-- <img 
            src="./imgs/congrats.svg" 
            :class="['max-w-30 max-h-30 transform transition duration-1000 ease-out', successAnimationClass]"
          > -->
          <h2 class="mt-3 font-semibold text-darkOne text-xl text-center">
            {{ $t('congratulations') }}!
          </h2>
          <p class="w-2/3 mt-2 text-darkOne font-normal text-sm text-center">
            {{ $t('view.competition.ticket_purchased_success') }}
          </p>
        </div>

        <div class="bg-white p-4 flex flex-row border-dashed border border-neutral100">
          <button
            @click="buyAgain"
            class="flex flex-row gap-2 items-center justify-center bg-gradient-to-l from-gradiantStart to-gradiantEnd p-4.5 rounded-full text-base font-bold uppercase text-white w-full cursor-pointer"
          >
            {{ $t('view.competition.buy_again') }}
          </button>
        </div>
      </div>

      <!-- Error Display -->
      <div v-if="errors.length > 0" class="p-4 bg-red-50 border-t border-red-200">
        <div v-for="(error, index) in errors" :key="index" class="text-red-600 text-sm">
          {{ error }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BuyTicketModal',
  props: {
    competition: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      visible: false,
      currentStep: 'selectType', // selectType, selectQuantity, success
      selectedType: null, // random or ready
      quantity: 1,
      loading: false,
      errors: [],
      successAnimationClass: 'scale-20 opacity-0'
    };
  },
  computed: {
    totalValue() {
      return this.quantity * this.competition.ticket_amount;
    }
  },
  methods: {
    show() {
      this.visible = true;
      this.resetModal();
    },
    hide() {
      this.visible = false;
    },
    handleClose() {
      this.hide();
    },
    resetModal() {
      this.currentStep = 'selectType';
      this.selectedType = null;
      this.quantity = 1;
      this.errors = [];
      this.successAnimationClass = 'scale-20 opacity-0';
    },
    selectTicketType(type) {
      this.selectedType = type;
    },
    proceedToQuantity() {
      if (this.selectedType === 'random') {
        this.currentStep = 'selectQuantity';
      } else {
        // For ready tickets, redirect to ready tickets page
        this.$router.push(`/competition/${this.competition.id}/ready-tickets`);
        this.hide();
      }
    },
    goBackToType() {
      this.currentStep = 'selectType';
    },
    incrementQuantity() {
      this.quantity++;
    },
    decrementQuantity() {
      if (this.quantity > 1) {
        this.quantity--;
      }
    },
    async proceedToPayment() {
      this.loading = true;
      this.errors = [];

      try {
        // Purchase multiple random tickets
        const purchases = [];
        for (let i = 0; i < this.quantity; i++) {
          purchases.push(
            this.$api.post(
              `competitions/${this.competition.id}/tickets`,
              {
                random: true,
                amount: this.competition.ticket_amount
              }
            )
          );
        }

        await Promise.all(purchases);
        
        this.currentStep = 'success';
        this.animateSuccess();
        
        // Emit event to refresh ticket list
        this.$emit('ticket-purchased');
      } catch (error) {
        this.errors = error.response?.data?.errors || ['An error occurred'];
      } finally {
        this.loading = false;
      }
    },
    animateSuccess() {
      this.$nextTick(() => {
        setTimeout(() => {
          this.successAnimationClass = 'scale-100 opacity-100';
        }, 50);
      });
    },
    buyAgain() {
      this.resetModal();
    }
  }
};
</script>

<style scoped>
.transition {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
</style>