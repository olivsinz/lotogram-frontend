<template>
  <!-- :class="selectedBalls.length == 0 ? 'opacity-0' : 'opactity-100'" :style="`bottom:${0 - scrollY}px`" -->
  <div
    class="flex flex-col px-5 pb-5 transition-all duration-1000 min-h-[60vh]"
  >
    <div
      v-if="rewardsIsFinished"
      class="flex space-x-5 transition-all duration-1000 justify-center items-center -mt-5"
      :class="
        !rewardsIsFinished
          ? 'opacity-0 -top-96 w-1/2'
          : 'opactity-100 top-0 w-full'
      "
    >
      <div
        class="flex flex-col items-center space-y-3 -mb-1 max-w-screen-xl w-full rounded-b-2xl py-8 px-5 bg-zinc-900 bg-opacity-50 backdrop-blur-xl"
      >
        <h2 class="font-bold text-lg">Çekiliş Sona Erdi</h2>
        <app-button
          @click="$router.push('/')"
          size="lg"
          :rounded="true"
          prefix-icon="ticket"
          suffix-icon="arrow-right"
          >Sonraki Çekilişe Git</app-button
        >
        <small
          >Tüm piyangoları görüntüle ve hemen yeni bir piyangoya çekilişine
          katıl, kazanmak artık imkansız değil.</small
        >
      </div>
    </div>
    <template :key="resultID" v-for="(result, resultID) in results">
      <div :class="!rewardIsStarted(result) ? '': 'mb-5'" class="flex-1 flex flex-col w-full items-center justify-center">
        <div
          class="flex space-x-3 w-full rounded-full bg-opacity-20 duration-1000 transition-all bg-zinc-950 shadow-inner backdrop-blur-lg"
          :class="[
            rewardIsFinished(result) ? 'md:w-2/6' : 'md:w-4/5',
            !rewardIsStarted(result)
              ? 'opacity-0 max-h-0 overflow-hidden'
              : 'opactity-100 max-h-96 p-3',
          ]"
        >
          <div
            class="flex-1 relative text-center"
            :key="ball.number"
            v-for="ball in result.selected_balls"
          >
            <div
              :class="
                ball.number == null
                  ? 'opacity-0 -top-96 w-1/2'
                  : 'opactity-100 top-0 w-full'
              "
              class="z-10 overflow-hidden aspect-square rounded-full relative shadow-2xl transition-all duration-1000"
              :style="{ background: ball.colors?.ligher || '#000' }"
            >
              <div
                class="absolute top-0 right-0 bottom-0 left-0 flex items-center justify-center font-medium text-white text-lg md:text-3xl"
                :style="`
        background: radial-gradient(
            circle at 50% 50%,
            rgba(0, 0, 0, 0),
            ${ball.colors?.darker || '#000'}
          )
          `"
              >
                {{ ball.number }}
              </div>
            </div>
          </div>
        </div>
        <!-- <div
          :class="
            !rewardIsStarted(result) && !rewardIsFinished(result)
              ? 'opactity-100 max-h-96'
              : 'opacity-0 max-h-0'
          "
          class="flex justify-center items-center transition-all"
        >
          <div
            class="flex space-x-2 items-center mt-3 text-2xl rounded-full backdrop-blur-lg bg-indigo-500 bg-opacity-10 border border-indigo-950 text-white px-3 py-2"
          >
            {{
              $t("view.competition.game.reward_waiting_text", {
                amount: $formatter.price(result.amount),
              })
            }}
          </div>
        </div> -->
        <div
          :class="
            rewardIsStarted(result) && !rewardIsFinished(result)
              ? 'opactity-100 max-h-96 py-2 mt-3'
              : 'opacity-0 max-h-0'
          "
          class="flex justify-center items-center transition-all"
        >
          <div
            class="flex space-x-2 items-center text-xl rounded-full backdrop-blur-lg bg-blue-500 bg-opacity-10 text-white px-4"
          >
            {{
              $t("view.competition.game.reward_started_text", {
                reward_title: result?.title,
                amount: $formatter.price(result.amount),
              })
            }}
          </div>
        </div>
        <div
          :class="
            !rewardIsFinished(result) || !result.won
              ? 'opacity-0 max-h-0'
              : 'opactity-100 max-h-96'
          "
          class="flex justify-center items-center transition-all"
        >
          <div
            :class="
              result?.won?.id == currentUser?.id
                ? 'bg-opacity-80 animate-bounce'
                : 'bg-opacity-20'
            "
            class="flex space-x-2 items-center mt-3 rounded-full backdrop-blur-lg bg-green-500 text-sm text-white pl-1 pr-3 py-1"
          >
            <app-avatar
              :size="24"
              :user="{ first_name: result?.won?.username }"
            ></app-avatar>
            <span class="">{{
              $t("view.competition.game.reward_text", {
                reward_title: result?.title,
                username: result?.won?.username,
                amount: $formatter.price(result.amount),
              })
            }}</span>
          </div>
        </div>
      </div>
    </template>
  </div>
  <Modal v-model="wonVisible"> </Modal>
</template>

<script>
import Emitter from "../../../utils/Emitter";
import Modal from "@/components/app/Modal";
import { mapGetters } from "vuex";

export default {
  props: {
    competition: {
      required: true,
      type: Object,
    },
    duration: {
      required: false,
      default: 3000,
    },
    balls: {
      required: true,
      type: Array,
    },
  },
  components: {
    Modal,
  },
  data() {
    return {
      wonVisible: false,
      ticketNumbers: [3, 16, 21, 47, 61, 85],
      selectedBalls: [],
      scrollY: 0,
      lottery: null,
      lotteryLoading: false,
      results: {},
      lotteryJson: {
        id: "acd67704-aa5f-4091-b107-ecf93377cc30",
        title: "H\u0131zl\u0131 Piyango",
        octet: 6,
        lottery_results: [
          {
            reward: {
              id: "afbfdfd7-a846-4a60-b883-04585b4f5019",
              percentage: "2.00",
            },
            ticket: {
              id: "9f33fb9d-6465-4918-b408-a6aac3ccc2ee",
              number: "4-6-8-1-4-5",
              number_order: "6",
              user: {
                id: "ef93eee4-7fef-4338-b146-7dbc0d4aa92a",
                username: "hasan",
              },
            },
          },
          {
            reward: {
              id: "2eafb650-25fb-4e6f-84a2-d6858800d701",
              percentage: "2.00",
            },
            ticket: {
              id: "b577bd4f-00af-41af-ae90-c51b3738d566",
              number: "4-6-8-1-5-2",
              number_order: "6",
              user: {
                id: "71c4d5f6-7ddd-47af-a2e0-311b31188fcb",
                username: "kemal",
              },
            },
          },
          {
            reward: {
              id: "df056147-0665-4af1-8abd-7aba64d8a445",
              percentage: "2.00",
            },
            ticket: {
              id: "0f01e191-8d98-48a9-9d63-187c49e68fcb",
              number: "4-6-8-1-5-3",
              number_order: "6",
              user: {
                id: "ef93eee4-7fef-4338-b146-7dbc0d4aa92a",
                username: "hasan",
              },
            },
          },
          {
            reward: {
              id: "2990f143-30ea-4b50-a7aa-23de1eb7eaa2",
              percentage: "2.00",
            },
            ticket: {
              id: "457e2df1-9068-4b29-84d0-1db0105dd791",
              number: "4-6-8-1-1-8",
              number_order: "6",
              user: {
                id: "ef93eee4-7fef-4338-b146-7dbc0d4aa92a",
                username: "hasan",
              },
            },
          },
          {
            reward: {
              id: "09e2ca52-8c8e-4b5a-a394-4b37846acd96",
              percentage: "2.00",
            },
            ticket: {
              id: "0341b577-8b18-4cf2-abd1-a96cf34522f6",
              number: "4-6-8-1-2-1",
              number_order: "6",
              user: {
                id: "71c4d5f6-7ddd-47af-a2e0-311b31188fcb",
                username: "kemal",
              },
            },
          },
          {
            reward: {
              id: "7be3fa78-d5e0-43ff-9c40-11fda7112ab6",
              percentage: "2.00",
            },
            ticket: {
              id: "9337b7a7-60b1-4286-a5f2-18df777239d1",
              number: "4-6-8-1-7-6",
              number_order: "6",
              user: {
                id: "62afa40b-a39f-49a3-8815-dc4a4ea8074c",
                username: "mehmet",
              },
            },
          },
          {
            reward: {
              id: "f6043b7d-b7ef-487c-8e36-30db6b6a3d40",
              percentage: "2.00",
            },
            ticket: {
              id: "e656a4cc-1e62-41fc-82ee-d094d035ad12",
              number: "4-6-8-1-3-1",
              number_order: "6",
              user: {
                id: "ef93eee4-7fef-4338-b146-7dbc0d4aa92a",
                username: "hasan",
              },
            },
          },
          {
            reward: {
              id: "3755d170-0df6-4c8b-b3a1-f0e00e3fb61f",
              percentage: "2.00",
            },
            ticket: {
              id: "597c34fa-e72a-4730-b5ef-ebee2228b05d",
              number: "4-6-8-1-0-3",
              number_order: "6",
              user: {
                id: "71c4d5f6-7ddd-47af-a2e0-311b31188fcb",
                username: "kemal",
              },
            },
          },
          {
            reward: {
              id: "ae51ac05-4536-42aa-ab29-3e10feb0bbe6",
              percentage: "2.00",
            },
            ticket: {
              id: "1a2c3674-c5d5-4e4c-bc8e-07b5fa1f4be3",
              number: "4-6-8-1-4-1",
              number_order: "6",
              user: {
                id: "93c1c8a4-3fa5-4980-9de3-5e92a0520321",
                username: "huseyin",
              },
            },
          },
        ],
      },
    };
  },
  computed: {
    ...mapGetters(["currentUser"]),
    tickets() {
      return [];
    },
    rewardsIsFinished() {
      if (Object.keys(this.results).length == 0) return false;
      let ret = true;
      Object.keys(this.results).forEach((key) => {
        if (!this.rewardIsFinished(this.results[key])) {
          ret = false;
          return;
        }
      });
      return ret;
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
  created() {
    this.$nextTick(() => {
      this.listenScroll();
      this.listenEvents();
      this.setResults();
    });
  },
  beforeUnmount() {
    Emitter.off("competitionResultAnnounced", this.competitionResultAnnounced);
    Emitter.off("competitionTicketWon", this.competitionTicketWon);
  },
  methods: {
    listenEvents() {
      Emitter.on("competitionResultAnnounced", this.competitionResultAnnounced);
      Emitter.on("competitionTicketWon", this.competitionTicketWon);
    },
    rewardIsStarted(reward) {
      let ret = false;
      reward.selected_balls.forEach((ball) => {
        if (ball.number != null) {
          ret = true;
          return;
        }
      });
      return ret;
    },
    rewardIsFinished(reward) {
      let ret = true;
      reward.selected_balls.forEach((ball) => {
        if (ball.number == null) {
          ret = false;
          return;
        }
      });
      return ret;
    },
    competitionTicketWon(e) {
      if (e.ticket.competition.id != this.competition.id) return;
      if (e.ticket?.reward?.id)
        this.results[e.ticket.reward.id].won = e.ticket.user;
    },
    competitionResultAnnounced(e) {
      if (e.competition.id != this.competition.id) return;
      this.selectBall(
        {
          id: e.reward.id,
        },
        e.lottery.number,
        e.lottery.order
      );
    },
    setResults() {
      this.competition.rewards.forEach((reward) => {
        this.results[reward.id] = reward;
        this.results[reward.id].selected_balls = [];
        this.results[reward.id].won = null;
        this.results[reward.id].amount = Math.floor(
          (this.competition.total_reward_amount / 100) * reward.percentage
        );
        for (let i = 0; i < 6; i++) {
          this.results[reward.id].selected_balls.push({
            order: i + 1,
            number: null,
          });
        }
      });
      this.getLottery();
    },
    getLottery() {
      this.lotteryLoading = true;
      this.$api.get(
        "competitions/" + this.competition.id + "/lottery",
        {},
        (response) => {
          //this.setLotteryResults(response.data.data);
          this.setLotteryResults(this.lotteryJson);
          this.lotteryLoading = false;
        }
      );
    },
    setLotteryResults(data) {
      this.lottery = data;
      this.lottery.lottery_results.forEach((result) => {
        result.ticket.number.split("-").forEach((number, index) => {
          this.selectBall(
            {
              ...result.reward,
              won: result.ticket.user,
            },
            number,
            index + 1
          );
        });
        return;
      });
    },
    selectBall(reward = null, number = null, index = null) {
      let selectedBall = this.balls.find((item) => item.number == number);
      let selectedBallIndex = this.results[reward.id].selected_balls.findIndex(
        (item) => item.order == index
      );
      if (selectedBallIndex != -1) {
        this.results[reward.id].won = reward.won;
        this.results[reward.id].selected_balls[selectedBallIndex] = {
          ...this.results[reward.id].selected_balls[selectedBallIndex],
          ...selectedBall,
        };
      }
    },
    listenScroll() {
      let self = this;
      document.addEventListener("scroll", function () {
        self.scrollY = window.scrollY;
      });
    },
    ballIsSelected(ball) {
      let index = this.selectedBalls.findIndex(
        (item) => item.number == ball.number
      );
      return index != -1;
    },
    selectBalls(ticket) {
      ticket.number.split("-").forEach((number, index) => {
        this.$nextTick(() => {
          let selectedBall = this.balls.find((item) => item.number == number);
          this.showSelectedBall(selectedBall);
        });
      });
    },
    showSelectedBall(ball) {
      this.selectedBalls.push(ball);
    },
  },
  watch: {
    rewardsIsFinished(val) {
      if (val) {
        this.$emit("finish");
      }
    },
  },
};
</script>
<style scoped>
.ball {
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

@keyframes roll {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(120vh);
  }
  75% {
    transform: translateY(25vh);
  }
}
</style>
