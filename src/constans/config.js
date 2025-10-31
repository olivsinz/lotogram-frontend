export const theme = {
  key: "indigo",
  dark: false,
  color: {
    key: "indigo",
    value: "#000000",
  },
};

export const orderStatuses = {
  "new": {
    key: "new",
    label: "view.order.status_new_name",
    color: "purple"
  },
  "processing": {
    key: "processing",
    label: "view.order.status_processing_name",
    color: "pink"
  },
  "pending": {
    key: "pending",
    label: "view.order.status_pending_name",
    color: "indigo"
  },
  "completed": {
    key: "completed",
    label: "view.order.status_completed_name",
    color: "success"
  },
  "canceled": {
    key: "canceled",
    label: "view.order.status_canceled_name",
    color: "warning"
  },
  "rejected": {
    key: "rejected",
    label: "view.order.status_rejected_name",
    color: "danger"
  },
  "accepted": {
    key: "accepted",
    label: "view.order.status_accepted_name",
    color: "success"
  },
}

export const chatThemes = {
  gray: {
    other: {
      class: "bg-gray-200 text-black",
    },
    me: {
      class: "bg-gray-700 text-white",
    },
  },
  violet: {
    other: {
      class: "bg-violet-100 text-violet-700",
    },
    me: {
      class: "bg-violet-600 text-white",
    },
  },
  sky: {
    other: {
      class: "bg-sky-100 text-sky-700",
    },
    me: {
      class: "bg-sky-600 text-white",
    },
  },
  indigo: {
    other: {
      class: "bg-indigo-50 text-indigo-700",
    },
    me: {
      class: "bg-indigo-600 text-white",
    },
  },
  fuchsia: {
    other: {
      class: "bg-fuchsia-100 text-fuchsia-700",
    },
    me: {
      class: "bg-fuchsia-600 text-white",
    },
  },
};

// export const language =
//   (navigator.language || navigator.userLanguage) === "tr-TR" ? "tr" : "en";

export const language = "tr";

export const currentUser = {
  id: null,
  name: null,
  surname: null,
  email: null,
  email_verified_at: null,
  password_change_required: null,
  is_active: true,
  api_token: "TOKEN",
  language: language,
  currency: null,
  settings: {
    chat: {
      theme: "black",
      sound: true,
    },
    favorites: [],
    notes: [],
    avatar: {
      type: "text", // text, image, photo
      key: "#2b3035",
    },
    ui: {
      container: false,
      breadcrumbShowOnHover: true,
      stickyHeader: false,
    },
    theme: theme,
    zoom: 100,
    location: +3,
    tutorials: [],
    last_version: "1.0.0",
    notifications: true,
    notifications_online: true,
    notifications_chat: true,
    notifications_other: true,
    filters: [],
    infos: [],
    developer: {
      disable_word_limit: false,
    },
  },
};

export const modules = {
  "user.store": {
    path: "/admin/settings/user/create",
    key: "user.store",
    icon: "user",
  },
  "user.update": {
    path: "/admin/settings/user/:id/edit",
    key: "user.update",
    icon: "user",
  },
  "user.index": {
    path: "/admin/settings/user",
    key: "user.index",
    icon: "user",
  },
  "user.show": {
    path: "/admin/settings/user/:id",
    key: "user.show",
    icon: "user",
  },
  "role.index": {
    path: "/admin/settings/role",
    key: "role.index",
    icon: "users",
  },
  "role.show": {
    path: "/admin/settings/role/:id",
    key: "role.show",
    icon: "users",
  },
  "role.store": {
    path: "/admin/settings/role/create",
    key: "role.store",
    icon: "users",
  },
  "role.update": {
    path: "/admin/settings/role/:id/edit",
    key: "role.update",
    icon: "users",
  },
  "tag.index": {
    path: "/admin/settings/tag",
    key: "tag.index",
    icon: "tag",
  },
  "tag.show": {
    path: "/admin/settings/tag/:id",
    key: "tag.show",
    icon: "tag",
  },
  "tag.store": {
    path: "/admin/settings/tag/create",
    key: "tag.store",
    icon: "tag",
  },
  "tag.update": {
    path: "/admin/settings/tag/:id/edit",
    key: "role.update",
    icon: "tag",
  },
  "history.index": {
    path: "/admin/settings/history",
    key: "history.index",
    icon: "layer-group",
  },
  "history.show": {
    path: "/admin/settings/history/:id",
    key: "history.show",
    icon: "layer-group",
  },
  "my_account.index": {
    path: "/account/account",
    key: "my_account.index",
    icon: "user",
  },
  "my_ticket.index": {
    path: "/account/ticket",
    key: "my_ticket.index",
    icon: "ticket",
  },
  "my_transaction.index": {
    path: "/account/transaction",
    key: "my_transaction.index",
    icon: "right-left",
  },
  "my_bonus.index": {
    path: "/account/bonus",
    key: "my_bonus.index",
    icon: "gift",
  },
  "my_wallet.index": {
    path: "/account/wallet",
    key: "my_wallet.index",
    icon: "wallet",
  },
  "support.index": {
    path: "/account/support",
    key: "support.index",
    icon: "headset",
  },
};

export const timezones = [
  {
    value: -12,
    text: "(GMT -12:00) Eniwetok, Kwajalein",
  },
  {
    value: -11,
    text: "(GMT -11:00) Midway Island, Samoa",
  },
  {
    value: -10,
    text: "(GMT -10:00) Hawaii",
  },
  {
    value: -9,
    text: "(GMT -9:00) Alaska",
  },
  {
    value: -8,
    text: "(GMT -8:00) Pacific Time (US & Canada)",
  },
  {
    value: -7,
    text: "(GMT -7:00) Mountain Time (US & Canada)",
  },
  {
    value: -6,
    text: "(GMT -6:00) Central Time (US & Canada), Mexico City",
  },
  {
    value: -5,
    text: "(GMT -5:00) Eastern Time (US & Canada), Bogota, Lima",
  },
  {
    value: -4,
    text: "(GMT -4:00) Atlantic Time (Canada), Caracas, La Paz",
  },
  {
    value: -3.5,
    text: "(GMT -3:30) Newfoundland",
  },
  {
    value: -3,
    text: "(GMT -3:00) Brazil, Buenos Aires, Georgetown",
  },
  {
    value: -2,
    text: "(GMT -2:00) Mid-Atlantic",
  },
  {
    value: -1,
    text: "(GMT -1:00) Azores, Cape Verde Islands",
  },
  {
    value: 0,
    text: "(GMT) Western Europe Time, London, Lisbon, Casablanca",
  },
  {
    value: 1,
    text: "(GMT +1:00) Brussels, Copenhagen, Madrid, Paris",
  },
  {
    value: 2,
    text: "(GMT +2:00) Kaliningrad, South Africa",
  },
  {
    value: 3,
    text: "(GMT +3:00) İstanbul, Baghdad, Riyadh, Moscow, St. Petersburg",
  },
  {
    value: 3.5,
    text: "(GMT +3:30) Tehran",
  },
  {
    value: 4,
    text: "(GMT +4:00) Abu Dhabi, Muscat, Baku, Tbilisi",
  },
  {
    value: 4.5,
    text: "(GMT +4:30) Kabul",
  },
  {
    value: 5,
    text: "(GMT +5:00) Ekaterinburg, Islamabad, Karachi, Tashkent",
  },
  {
    value: 5.5,
    text: "(GMT +5:30) Bombay, Calcutta, Madras, New Delhi",
  },
  {
    value: 5.75,
    text: "(GMT +5:45) Kathmandu",
  },
  {
    value: 6,
    text: "(GMT +6:00) Almaty, Dhaka, Colombo",
  },
  {
    value: 7,
    text: "(GMT +7:00) Bangkok, Hanoi, Jakarta",
  },
  {
    value: 8,
    text: "(GMT +8:00) Beijing, Perth, Singapore, Hong Kong",
  },
  {
    value: 9,
    text: "(GMT +9:00) Tokyo, Seoul, Osaka, Sapporo, Yakutsk",
  },
  {
    value: 9.5,
    text: "(GMT +9:30) Adelaide, Darwin",
  },
  {
    value: 10,
    text: "(GMT +10:00) Eastern Australia, Guam, Vladivostok",
  },
  {
    value: 11,
    text: "(GMT +11:00) Magadan, Solomon Islands, New Caledonia",
  },
  {
    value: 12,
    text: "(GMT +12:00) Auckland, Wellington, Fiji, Kamchatka",
  },
];