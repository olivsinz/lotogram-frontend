<template>
  <app-list-action
    :description="$t('layout.permissions.notification_access_description')"
    :label="$t('layout.permissions.notification_access_title')"
    :icon="permissions.notifications === 'granted' ? 'bell' : 'bell-slash'"
    :flexible="true">
    <app-button
      v-if="permissions.notifications === 'prompt'"
      @click="getNotificationsPermission"
      suffix-icon="bell"
      :fulled="true">
      {{ $t("layout.permissions.permissions_notification_prompt") }}
    </app-button>
    <app-button
      v-else-if="permissions.notifications === 'denied'"
      :disabled="true"
      suffix-icon="bell-slash"
      :fulled="true">
      {{ $t("layout.permissions.permissions_notification_denied") }}
    </app-button>
    <app-button
      class="m-2 md:m-0"
      v-else-if="permissions.notifications === 'granted'"
      :disabled="true"
      suffix-icon="check"
      :fulled="true">
      {{ $t("layout.permissions.permissions_notification_granted") }}
    </app-button>
  </app-list-action>
  <div class="px-6" v-if="permissions.notifications === 'denied'">
    <div
      class="my-4 border border-red-500 bg-red-50 border-dashed p-6 rounded-xl text-sm">
      <p>
        {{ $t("layout.permissions.description") }}
      </p>
      <a class="block mt-2 font-medium text-sky-600" href="#">
        <app-icon name="external-link" class="mr-2"></app-icon>
        {{ $t("layout.permissions.title") }}
      </a>
    </div>
  </div>
  <app-list-action
    :description="$t('layout.permissions.microphone_access_description')"
    :label="$t('layout.permissions.microphone_access_title')"
    :icon="
      permissions.microphone === 'granted' ? 'microphone' : 'microphone-slash'
    "
    :flexible="true">
    <app-button
      v-if="permissions.microphone === 'prompt'"
      @click="getMicrophonePermission"
      suffix-icon="microphone"
      :fulled="true">
      {{ $t("layout.permissions.permissions_microphone_prompt") }}
    </app-button>
    <app-button
      class="m-2 md:m-0"
      v-else-if="permissions.microphone === 'denied'"
      :disabled="true"
      suffix-icon="microphone-slash"
      :fulled="true">
      {{ $t("layout.permissions.permissions_microphone_denied") }}
    </app-button>
    <app-button
      v-else-if="permissions.microphone === 'granted'"
      :disabled="true"
      suffix-icon="check"
      :fulled="true">
      {{ $t("layout.permissions.permissions_microphone_granted") }}
    </app-button>
  </app-list-action>
  <div class="px-6" v-if="permissions.microphone === 'denied'">
    <div
      class="my-4 border border-red-500 bg-red-50 border-dashed p-6 rounded-xl text-sm">
      <p>
        {{ $t("layout.permissions.microphone_blocked_description") }}
      </p>
      <a class="block mt-2 font-medium text-sky-600" href="#">
        <app-icon name="external-link" class="mr-2"></app-icon>
        {{ $t("layout.permissions.microphone_blocked_title") }}
      </a>
    </div>
  </div>
</template>
<script>
import PreferencesComponent from "./../../../mixins/PreferencesComponent";
export default {
  data() {
    return {
      devices: {
        audioInputs: [],
        audioOutputs: [],
      },
    };
  },
  computed: {},
  created() {},
  methods: {
    getDevices(list) {
      navigator.mediaDevices
        .enumerateDevices()
        .then((list) => {
          list.forEach((item) => {
            if (item.kind === "audioinput") {
              this.devices.audioInputs.push(item);
            } else if (item.kind === "audiooutput") {
              this.devices.audioOutputs.push(item);
            }
          });
        })
        .catch((error) => {
          console.log(error);
        });
    },
    setDevice(element, sinkId) {
      if (typeof element.sinkId !== "undefined") {
        element
          .setSinkId(sinkId)
          .then(() => {
            console.log(`Success, audio output device attached: ${sinkId}`);
          })
          .catch((error) => {
            let errorMessage = error;
            if (error.name === "SecurityError") {
              errorMessage = `You need to use HTTPS for selecting audio output device: ${error}`;
            }
            // Jump back to first output device in the list as it's the default.
            audioOutputSelect.selectedIndex = 0;
          });
      } else {
        console.warn("Browser does not support output device selection.");
      }
    },
    getMicrophonePermission() {
      navigator.mediaDevices.getUserMedia({ audio: true }).then(() => {
        console.log("Set");
      });
    },
    getNotificationsPermission() {
      Notification.requestPermission().then(() => {
        this.currentUser.permissions.notifications = "granted";
      });
    },
    handleChangeAudioInput() {
      console.log("Audio:", document.getElementsByTagName("audio"));
      console.log(this.currentUser.settings.default_devices.input);
    },
    handleChangeAudioOutput() {},
  },
  mixins: [PreferencesComponent],
};
</script>
