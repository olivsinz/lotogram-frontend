import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import API from "./utils/API";
import Emitter from "./utils/Emitter";
import Formatter from "./utils/Formatter";
import i18n from "./utils/I18n";
import { VueReCaptcha } from "vue-recaptcha-v3";
import Echo from "laravel-echo";
import VueTheMask from "vue-the-mask";
import VueApexCharts from "vue3-apexcharts";
import * as Sentry from "@sentry/vue";

window.Pusher = require("pusher-js");

// Third Party Libraries
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";

// Styles
//require("@/assets/css/site.css");
//import "@/assets/css/app.css";
import "@/assets/css/fontawesome.all.min.css";
import "@/assets/css/style.css";
import "animate.css";

// Components
import AppDivider from "./components/app/Divider";
import AppClipboard from "./components/app/Clipboard";
import AppIcon from "./components/app/Icon";
import AppFormRow from "./components/app/FormRow";
import AppFormSelect from "./components/form/Select";
import AppLabel from "./components/app/Label";
import AppLabelValue from "./components/app/LabelValue";
import AppFormPasswordInput from "./components/form/PasswordInput";
import AppModalFormRow from "./components/form/ModalFormRow";
import AppFormIconInput from "./components/form/IconInput";
import AppMediaInput from "./components/form/MediaInput";
import AppUrlInput from "./components/form/Url";
import AppSelectCategory from "./components/form/CategorySelect";
import AppSelectUser from "./components/form/UserSelect";
import AppFile from "./components/form/File";
import AppFiles from "./components/form/Files";
import AppPhone from "./components/form/Phone";
import AppBirthDate from "./components/form/Birthdate";
import AppEditorInput from "./components/form/Editor";
import AppPriceInput from "./components/form/PriceInput";
import AppPriceRangeInput from "./components/form/PriceRange";
import AppColorPalette from "./components/form/ColorPalette";
import AppCurrencyInput from "./components/form/Currency";
import AppDropdown from "./components/form/Dropdown";
import AppTitle from "./components/app/Title";
import AppUser from "./components/app/User";
import AppInfo from "./components/app/Info";
import AppSkeleton from "./components/app/Skeleton";
import AppSelectInput from "./components/form/SelectInput";
import AppList from "./components/app/List";
import AppPreview from "./components/app/Preview";
import AppAvatar from "./components/app/Avatar";
import AppLog from "./components/app/Log";
import AppBadge from "./components/app/Badge";
import AppEmpty from "./components/app/Empty";
import AppTextDate from "./components/text/Date";
import AppTextDateRange from "./components/text/DateRange";
import AppModuleCard from "./components/app/Card";
import AppModuleTable from "./components/app/Table";
import AppSvg from "./components/app/Svg";
import AppListItem from "./components/app/ListItem";
import AppListAction from "./components/app/ActionList";
import AppAccordion from "./components/app/Accordion";
import AppModernModal from "./components/app/ModernModal";
import AppSelector from "./components/app/Selector";
import AppRadioButton from "./components/form/RadioButton";
import AppNumberInput from "./components/form/Number";
import AppRate from "./components/form/Rate";
import "./assets/tailwind.css";

// Create App
const app = createApp(App);

// Set Componenets
app.component("app-divider", AppDivider);
app.component("app-clipboard", AppClipboard);
app.component("app-icon", AppIcon);
app.component("app-form-row", AppFormRow);
app.component("app-select", AppFormSelect);
app.component("app-label", AppLabel);
app.component("app-label-value", AppLabelValue);
app.component("app-form-password-input", AppFormPasswordInput);
app.component("app-modal-form-row", AppModalFormRow);
app.component("app-form-icon-input", AppFormIconInput);
app.component("app-media-input", AppMediaInput);
app.component("app-selector", AppSelector);
app.component("app-select-category", AppSelectCategory);
app.component("app-select-user", AppSelectUser);
app.component("app-file", AppFile);
app.component("app-files", AppFiles);
app.component("app-editor-input", AppEditorInput);
app.component("app-phone-input", AppPhone);
app.component("app-birthdate-input", AppBirthDate);
app.component("app-color-palette-input", AppColorPalette);
app.component("app-url-input", AppUrlInput);
app.component("app-price-input", AppPriceInput);
app.component("app-price-range-input", AppPriceRangeInput);
app.component("app-currency-input", AppCurrencyInput);
app.component("app-dropdown", AppDropdown);
app.component("app-title", AppTitle);
app.component("app-user", AppUser);
app.component("app-info", AppInfo);
app.component("app-skeleton", AppSkeleton);
app.component("app-select-input", AppSelectInput);
app.component("app-list", AppList);
app.component("app-preview", AppPreview);
app.component("app-avatar", AppAvatar);
app.component("app-log", AppLog);
app.component("app-badge", AppBadge);
app.component("app-empty", AppEmpty);
app.component("app-text-date", AppTextDate);
app.component("app-text-date-range", AppTextDateRange);
app.component("app-card", AppModuleCard);
app.component("app-table", AppModuleTable);
app.component("app-svg", AppSvg);
app.component("app-list-item", AppListItem);
app.component("app-list-action", AppListAction);
app.component("app-accordion", AppAccordion);
app.component("app-modern-modal", AppModernModal);
app.component("app-radio-button", AppRadioButton);
app.component("app-number-input", AppNumberInput);
app.component("app-rate", AppRate);

// Globals
app.config.globalProperties.$api = API;
app.config.globalProperties.$emit = Emitter;
app.config.globalProperties.$formatter = Formatter;

// Sentry.init({
//   app,
//   dsn: process.env.VUE_APP_VITE_SENTRY_DSN_PUBLIC,
//   integrations: [
//     Sentry.browserTracingIntegration({ router }),
//     Sentry.replayIntegration(),
//   ],
//   tracesSampleRate: 1.0,
//   tracePropagationTargets: ["localhost"],
//   replaysSessionSampleRate: 0.1,
//   replaysOnErrorSampleRate: 1.0,
// });

//Connect Echo
if (!window.Pusher || !window.Pusher.instances.length) {
  app.config.globalProperties.$echo = new Echo({
    broadcaster: "pusher",
    key: process.env.VUE_APP_PUSHER_APP_KEY,
    cluster: process.env.VUE_APP_PUSHER_APP_CLUSTER,
    forceTLS: false,
    authorizer: (channel) => {
      return {
        authorize: (socketId, callback) => {
          API.post(
            "broadcasting/auth",
            {
              socket_id: socketId,
              channel_name: channel.name,
            },
            (res) => {
              callback(false, res.data);
            },
            (err) => {
              callback(true, err);
            }
          );
        },
      };
    },
  });
}

app.use(VueApexCharts);
app.use(ElementPlus);
app.use(store);
app.use(router);
app.use(i18n);
app.use(VueTheMask);
app.use(VueReCaptcha, { siteKey: process.env.VUE_APP_GOOGLE_RECAPTCHA_KEY });

// Mount
app.mount("#app");
export default app;
