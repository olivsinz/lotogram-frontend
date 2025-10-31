import { ElNotification } from "element-plus";
import Notification from "@/utils/Notification";
import get from "lodash.get";
import Package from "./../../package";
import { theme, language } from "./../constans/config";
import User from "./user";

//let audio = new Audio("/app/assets/sounds/notification.mp3");

export default {
  state: () => ({
    activity: localStorage.getItem("activity")
      ? JSON.parse(localStorage.getItem("activity"))
      : null,
    version: Package.version,
    users: [],
    notifications:
      localStorage.getItem("notifications") !== null &&
        localStorage.getItem("notifications") !== ""
        ? JSON.parse(localStorage.getItem("notifications"))
        : [],
    permissions: {
      microphone: null,
      notifications: null,
    },
    theme: get(User.getters.currentUser, "settings.theme")
      ? User.getters.currentUser.settings.theme
      : theme,
    language: get(User.getters.currentUser, "settings.language")
      ? User.getters.currentUser.language
      : language,
  }),
  mutations: {
    setActivity(state, payload) {
      state.activity = payload;
      localStorage.setItem("activity", JSON.stringify(payload));
    },
    clearActivity(state) {
      state.activity = null;
      localStorage.removeItem("activity");
    },
    setVersion(state, payload) {
      state.version = payload;
    },
    setPermissionMicrophone(state, payload) {
      state.permissions.microphone = payload;
    },
    setPermissionNotifications(state, payload) {
      state.permissions.notifications = payload;
    },
    setUsers(state, payload) {
      state.users = payload;
    },
    pushUsers(state, payload) {
      state.users.push(payload);
    },
    setNotifications(state, payload) {
      state.notifications = payload;
      localStorage.setItem("notifications", JSON.stringify(payload));
    },
    pushNotifications(state, payload) {
      state.notifications.push({
        ...payload,
        created_at: new Date(),
        read: false,
      });
      localStorage.setItem(
        "notifications",
        JSON.stringify(state.notifications)
      );
    },
  },
  actions: {
    clearNotifications({ commit, getters }) {
      commit("setNotifications", []);
    },
    readNotifications({ commit, getters }) {
      getters.notifications.forEach(function (notification, index) {
        this[index].read = true;
      }, getters.notifications);
      commit("setNotifications", getters.notifications);
    },
    pushNotification({ commit, getters }, payload) {
      if (getters.currentUser.settings.notifications) {
        //audio.play();
        let isClickable = Notification.isClickable(payload);
        let navigatingIcon = isClickable
          ? `<div class="w-auto pt-1">
                  <div class="bg-indigo-50 cursor-pointer group-hover:bg-indigo-100 flex justify-center items-center h-10 w-10 rounded-full">
                    <i class="fa-light fa-arrow-right"></i>
                  </div>
                </div>`
          : "";
        commit("pushNotifications", payload);
        if (document.hasFocus()) {
          ElNotification({
            showClose: true,
            dangerouslyUseHTMLString: true,
            duration: 200002,
            message: `<div class="group text-left flex items-start break-word gap-4 ${isClickable ? "pt-3" : ""
              }">
                <div class="w-auto pt-1">
                  <div class="h-10 w-10 bg-indigo-950 text-indigo-500 rounded-2xl flex items-center justify-center">
                    <i class="text-xl fa-duotone fa-${Notification.icon(
                payload
              )}"></i>
                  </div>
                </div>
                <div class="flex-1 w-full">
                  <h2 style="line-height:19px" class="font-bold text-md text-black dark:text-white">${payload.title
              }</h2>
                  <span class="text-sm block text-zinc-300 mt-0">${payload.message}</span>
                </div>
                ${navigatingIcon}
              </div>`,
            onClick: () => {
              Notification.goTo(payload);
            },
          });
        } else {
          new window.Notification(payload.message, {
            icon: "@/public/favicon.ico",
          });
        }
      }
    },
  },
  getters: {
    version: (state) => {
      return state.version;
    },
    activity: (state) => {
      return state.activity;
    },
    theme: (state) => {
      return state.theme;
    },
    language: (state) => {
      return state.language;
    },
    permissions: (state) => {
      return state.permissions;
    },
    notifications: (state) => {
      return state.notifications;
    },
    users: (state) => {
      return state.users;
    },
    notificationsCountByModule: (state) => (module) => {
      let notifications = [];
      notifications = state.notifications.filter((item) => {
        return item.module === module && item.read === false;
      });
      return notifications.length;
    },
    unreadNotificationCount: (state) => {
      let count = 0;
      state.notifications.forEach((notification) => {
        if (!notification.read) count++;
      });
      return count;
    },
  },
};
