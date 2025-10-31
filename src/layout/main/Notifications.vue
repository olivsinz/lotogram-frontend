<template>
  <div
    @click="show"
    class="flex items-center group md:w-[400px] w-full rounded-full border border-transparent cursor-pointer transition-all hover:border-purple-800"
  >
    <div class="flex-1 h-12 overflow-hidden relative">
      <div
        class="notification-container text-center absolute bottom-0 left-0 w-full overflow-hidden"
      >
        <div
          v-for="(notification, index) in notifications"
          :key="index"
          :class="
            lastNotification?.id === notification.id
              ? 'opacity-100 scale-100 mb-0'
              : 'opacity-0 scale-75 -mb-12'
          "
          class="h-12 text-xs md:text-sm pl-5 flex line-clamp-1 items-center justify-start md:justify-end text-left md:text-right transition-all duration-300 text-gradient-secondary"
        >
          {{ notification.message }}
        </div>
      </div>
    </div>
    <div class="w-auto group-hover:text-purple-700">
      <slot name="reference"></slot>
    </div>
  </div>
  <Modal size="small" v-model="visible">
    <template #header>
      <div class="p-5">
        <app-title
          icon="bell"
          :description="$t('layout.notification.description')"
          >{{ $t("layout.notification.title") }}</app-title
        >
        <div
          class="flex p-1 rounded-xl bg-indigo-950 mt-5"
          v-if="currentUser?.id"
        >
          <div
            v-for="(tab, key) in tabs"
            @click="activeTab = key"
            :key="key"
            class="flex flex-1 rounded-lg items-center cursor-pointer text-sm text-center h-10 justify-center border-b-2"
            :class="
              activeTab == key
                ? 'bg-indigo-500 border-indigo-900 '
                : 'border-transparent'
            "
          >
            <app-icon class="mr-2" :name="tab.icon"></app-icon>{{ tab.label }}
          </div>
        </div>
      </div>
    </template>
    <div class="p-5">
      <template v-if="activeTab == 'liveNotifications'">
        <app-empty
          v-if="notifications.length === 0"
          icon="bells"
          :title="$t('layout.notification.no_notification')"
          :description="$t('layout.notification.no_notification_description')"
        >
        </app-empty>
        <template v-else>
          <div
            v-for="(notification, index) in notifications"
            :key="index"
            class="flex items-center space-x-3 mb-3"
          >
            <div
              class="w-10 h-10 flex items-center justify-center rounded-full bg-zinc-900 text-purple-500"
            >
              <app-icon name="bell"></app-icon>
            </div>
            <div class="flex-1">
              <div class="text-sm line-clamp-2">
                {{ notification.message }}
              </div>
            </div>
          </div>
        </template>
      </template>
      <template v-else>
        <app-list ref="notifications" :per-page="100" url="me/notifications">
          <template v-slot="scope">
            <div class="flex items-center space-x-3 mb-3">
              <div
                class="w-10 h-10 flex items-center justify-center rounded-full bg-zinc-900 text-purple-500"
              >
                <app-icon name="bell"></app-icon>
              </div>
              <div class="flex-1">
                <div class="text-sm line-clamp-2">
                  {{ scope.row.key }}
                </div>
              </div>
            </div>
          </template>
        </app-list>
      </template>
    </div>
    <template #footer>
      <div class="flex p-5 bg-zinc-950">
        <div class="flex-1">
          <app-label
            :text="true"
            :label="$t('layout.notification.status')"
            :description="$t('layout.notification.status_description')"
          >
            <el-switch
              :active-text="$t('layout.notification.active')"
              :passive-text="$t('layout.notification.passive')"
              @change="handleChangeNotificationStatus"
              v-model="notificationStatus"
            ></el-switch>
          </app-label>
        </div>
      </div>
    </template>
  </Modal>
</template>
<script>
import Modal from "@/components/app/Modal";
import Emitter from "../../utils/Emitter";
import { mapGetters } from "vuex";

export default {
  components: {
    Modal,
  },
  data() {
    return {
      notificationStatus: true,
      visible: false,
      lastNotification: null,
      notifications: [],
      timeout: 5000,
      tabs: {
        liveNotifications: {
          icon: "bell-on",
          label: this.$t("layout.notification.live_notifications"),
        },
        myNotifications: {
          icon: "bell",
          label: this.$t("layout.notification.my_notifications"),
        },
      },
      activeTab: "liveNotifications",
      notificationTemplates: [
        "Heyecan verici piyango çekilişleri yakında başlıyor, takipte kal!",
        "Sürpriz ödüller ve büyük paralarla dolu bir dünyaya hazır ol!",
        "Yakında açılıyoruz, kazanma şansını kaçırma!",
        "Çok yakında burada kazanmanın keyfini yaşa!",
        "Sitemiz yakında yayında, büyük ödüller için hazır ol!",
        "Yakında başlayacak piyango çekilişleriyle kazanmanın keyfini yaşa!",
        "Açılışımıza özel piyango çekilişlerle büyük ödüller kazan!",
        "Sürprizlerle dolu bir dünyaya adım atmak için hazır ol!",
        "Heyecan verici piyango çekilişleri için geri sayım başladı!",
        "Yakında burada kazanma şansını kaçırma!",
        "Sitemiz çok yakında açılıyor, büyük ödüller seni bekliyor!",
        "Çok yakında başlayacak piyango çekilişleriyle kazanma şansını yakala!",
        "Sitemizin açılışı için geri sayım başladı, büyük ödüller ve sürprizler seni bekliyor!",
        "Yakında başlayacak olan piyango çekilişleriyle kazanmanın heyecanını yaşa!",
        "Açılışımız çok yakında, büyük paralarla dolu bir dünyaya adım at!",
        "Büyük ödüller için geri sayım başladı, sitemiz çok yakında açılıyor!",
        "Heyecan verici piyango çekilişleri ve sürprizlerle dolu bir dünyaya hoş geldin!",
        "Yakında başlayacak piyango çekilişleriyle kazanmanın heyecanını şimdiden yaşa!",
        "Sitemizin açılışı için geri sayım başladı, takipte kal!",
        "Çok yakında burada büyük paralar kazanma şansı seni bekliyor!",
        "Sitemizin açılışı için heyecanlıyız, kazanma şansını kaçırma!",
        "Büyük ödüller ve sürprizlerle dolu bir dünyaya adım atmak için hazırlan!",
        "Yakında başlayacak piyango çekilişleriyle büyük paralar kazanma şansını kaçırma!",
        "Sitemizin açılışı çok yakında, büyük ödüller için hazırlıklı ol!",
        "Heyecan verici piyango çekilişleriyle dolu bir dünyaya giriş yapmak için hazırlan!",
        "Sitemiz yakında açılıyor, büyük ödüllerle dolu bir dünya seni bekliyor!",
        "Sosyal medya hesaplarımızı takip et, yeni çekiliş ve duyuruları kaçırma!",
      ],
    };
  },
  computed: {
    ...mapGetters(["currentUser"]),
  },
  created() {
    this.listenEvents();
    // this.addRandomNotification();
    // setInterval(() => {
    //   this.addRandomNotification();
    // }, 3000);
  },
  beforeUnmount() {
    Emitter.off("liveNotification", this.handleLiveNotification);
  },
  methods: {
    listenEvents() {
      this.addNotification({
        id: Math.random(),
        message:
          "Hoş geldiniz, sitem bildirimleriniz anlık olarak bu alanda görülecek",
        owner: null,
        owner_id: null,
      });
      Emitter.on("liveNotification", this.handleLiveNotification);
    },
    handleLiveNotification(notification) {
      this.addNotification(notification);
    },
    addRandomNotification() {
      const randomIndex = Math.floor(
        Math.random() * this.notificationTemplates.length
      );
      const randomMessage = this.notificationTemplates[randomIndex];
      this.addNotification({
        id: Math.random(),
        message: randomMessage,
      });
    },
    handleChangeNotificationStatus() {
      if (!this.notificationStatus) {
        this.notifications = [];
      }
    },
    addNotification(notification) {
      if (!this.notificationStatus) {
        return;
      }
      this.notifications.push(notification);
      this.$nextTick(() => {
        setTimeout(() => {
          this.lastNotification = notification;
        }, 100);
      });
      setTimeout(() => {
        this.removeNotification();
      }, this.timeout);
    },
    removeNotification() {
      // this.notifications.shift();
    },
    show() {
      this.visible = true;
    },
    hide() {
      this.visible = false;
    },
  },
};
</script>