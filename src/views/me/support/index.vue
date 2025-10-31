<template>
  <app-module>
    <app-module-header></app-module-header>
    <app-module-main>
      <app-module-body class="z-20">
        <app-module-main>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
            <div
              class="bg-zinc-800 rounded-lg shadow-lg p-6 flex flex-col space-y-5"
            >
              <h2 class="text-xl h-auto font-semibold">Canlı Destek</h2>
              <p class="flex-1">
                Sorularınız mı var? Canlı destek ekibimizle hemen iletişime
                geçin. Anında yanıt alın.
              </p>
              <div class="h-auto">
                <app-button @click="openChat" :fulled="true"
                  >Canlı Destek Başlat</app-button
                >
              </div>
            </div>
            <div
              class="bg-zinc-800 rounded-lg shadow-lg p-6 flex flex-col space-y-5"
            >
              <h2 class="text-xl h-auto font-semibold">E-posta</h2>
              <p class="flex-1">
                Destek ekibimize e-posta gönderin. 24 saat içinde size geri
                dönüş yapılacaktır.
              </p>
              <div class="h-auto">
                <a href="mailto:info@lotogram.org">
                  <app-button :fulled="true">E-posta Gönder</app-button>
                </a>
              </div>
            </div>
          </div>
        </app-module-main>
      </app-module-body>
    </app-module-main>
  </app-module>
</template>
<script>
export default {
  data() {
    return {
      tawkID: "67e4361bb8cfb3190fc7f86e",
    };
  },
  data() {
    return {
      tawkSDKReady: false,
    };
  },
  mounted() {
    this.setTawkSDK();
  },
  methods: {
    setTawkSDK() {
      if (window.Tawk_API) {
        return;
      }
      const tawk = document.createElement("script");
      tawk.type = "text/javascript";
      tawk.async = true;
      tawk.src = `https://embed.tawk.to/${this.tawkID}/default`;
      tawk.charset = "UTF-8";
      document.head.appendChild(tawk);
      let self = this;
      tawk.onload = () => {
        window.Tawk_API = window.Tawk_API || {};
        window.Tawk_LoadStart = new Date();
        window.Tawk_API.onLoad = () => {
          window.Tawk_API.hideWidget();
        };
      };
    },
    openChat() {
      if (window.Tawk_API) {
        window.Tawk_API.toggle();
      }
    },
  },
};
</script>
