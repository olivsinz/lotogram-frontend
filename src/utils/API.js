import Axios from 'axios';
import { ElMessage } from 'element-plus';
import Emitter from './Emitter';
import index from '../store/index';
import { serialize } from 'object-to-formdata';
import { language } from '@/constans/config';
import Store from '@/store';
import router from '@/router';
import { modules } from '@/constans/config';
import get from 'lodash.get';
import i18n from '@/utils/I18n';

const API = {
  user(key) {
    let user = localStorage.getItem('user')
      ? JSON.parse(localStorage.getItem('user'))
      : null;
    if (!user || typeof user !== 'object' || (key && !user[key])) {
      return false;
    }
    return key ? user[key] : user;
  },
  has(key) {
    if (this.getEnumByID('user_type', this.user('type')).key === 'owner') {
      return true;
    }
    let userPermissions = this.user('permissions');
    if (!(userPermissions instanceof Array)) {
      return false;
    }
    let check = false;
    userPermissions.forEach((item) => {
      if (item.key === key) {
        check = true;
      }
    });
    return check;
  },
  prepareFilters(filters) {
    let prepared = {};
    Object.keys(filters).forEach((item) => {
      const currentValue = filters[item];
      const isObject =
        typeof currentValue === 'object' && !Array.isArray(currentValue);
      if (
        isObject &&
        currentValue &&
        'value' in currentValue &&
        currentValue.value
      ) {
        prepared[item] = currentValue.value.id || currentValue.value;
      } else if (isObject && currentValue) {
        prepared[item] = currentValue.id;
      } else if (currentValue !== '' && currentValue != null) {
        prepared[item] = currentValue;
      }
    });
    return prepared;
  },
  isset(variable) {
    if (typeof variable === 'undefined') {
      return false;
    }
    if (variable === null) {
      return false;
    }
    return false;
  },
  isempty(obj) {
    for (var prop in obj) {
      if (obj.hasOwnProperty(prop)) {
        return false;
      }
    }
    return JSON.stringify(obj) === JSON.stringify({});
  },
  remember(user) {
    //Set Remember Me
    let cache = {
      id: user.id,
      first_name: user.first_name,
      last_name: user.last_name,
      username: user.username,
    };
    let lastUsers = localStorage.getItem('lastUsers')
      ? JSON.parse(localStorage.getItem('lastUsers'))
      : [];

    let cacheIndex = lastUsers.findIndex((item, key) => {
      return item.username === cache.username;
    });
    if (cacheIndex !== -1) {
      lastUsers.splice(cacheIndex, 1);
      lastUsers.unshift(cache);
    } else {
      lastUsers.unshift(cache);
    }
    localStorage.setItem('lastUsers', JSON.stringify(lastUsers));
  },
  login(data = null, callback = (data) => {}, callbackErrors = (errors) => {}) {
    let url = data.has_tfa ? 'login/with-tfa' : 'login';
    this.create({
      customUrl: false,
      type: 'POST',
      url,
      data,
      callback,
      callbackErrors,
    });
  },
  refreshToken(callback, callbackErrors) {
    this.create({
      customUrl: false,
      type: 'GET',
      url: 'refresh-token',
      data: null,
      callback,
      callbackErrors,
    });
  },
  isEmailVerified() {
    return !!this.user('email_verified_at');
  },
  isPhoneVerified() {
    return !!this.user('phone_verified_at');
  },
  isUserLogged() {
    return !!this.user('id');
  },
  checkRequest(handle) {
    handle();
    return;
    let user = this.user();
    if (user) {
      let now = new Date().getTime() / 1000;
      let currentTime = user.api_token_current_time;
      let lifeTime = user.api_token_life_time;
      let rangeDate = Math.floor(lifeTime * 0.2); //env'ye eklenecek
      if (currentTime + rangeDate < now && !index.getters.refreshTokenLoading) {
        index.commit('setRefreshTokenLoading', true);
        this.refreshToken(
          (response) => {
            user.api_token = response.data.data.api_token;
            user.api_token_current_time =
              response.data.data.api_token_current_time;
            user.api_token_life_time = response.data.data.api_token_life_time;
            index.commit('setUser', user);
            index.commit('setRefreshTokenLoading', false);
            handle();
          },
          () => {
            handle();
            index.commit('setRefreshTokenLoading', false);
          }
        );
      } else {
        if (!index.getters.refreshTokenLoading) {
          handle();
        } else {
          let interval = null;
          interval = setInterval(() => {
            if (!index.getters.refreshTokenLoading) {
              handle();
              clearInterval(interval);
            }
          }, 1000);
        }
      }
    } else {
      handle();
    }
  },
  multipart(type, url, data, callback, callbackErrors) {
    if (!data) {
      data = {};
    }
    this.checkRequest(() => {
      this.create({
        customUrl: false,
        type,
        url,
        data: serialize(data),
        callback,
        callbackErrors,
        multipart: true,
      });
    });
  },
  get(url, data, callback, callbackErrors) {
    this.checkRequest(() => {
      this.create({
        customUrl: false,
        type: 'GET',
        url,
        data,
        callback,
        callbackErrors,
      });
    });
  },
  post(url, data, callback, callbackErrors) {
    this.checkRequest(() => {
      this.create({
        customUrl: false,
        type: 'POST',
        url,
        data,
        callback,
        callbackErrors,
      });
    });
  },
  put(url, data, callback, callbackErrors) {
    this.checkRequest(() => {
      this.create({
        customUrl: false,
        type: 'PUT',
        url,
        data,
        callback,
        callbackErrors,
      });
    });
  },
  delete(url, data, callback, callbackErrors) {
    this.checkRequest(() => {
      this.create({
        customUrl: false,
        type: 'DELETE',
        url,
        data,
        callback,
        callbackErrors,
      });
    });
  },
  patch(url, data, callback, callbackErrors) {
    this.checkRequest(() => {
      this.create({
        customUrl: false,
        type: 'PATCH',
        url,
        data,
        callback,
        callbackErrors,
      });
    });
  },
  inIframe() {
    try {
      return window.self !== window.top;
    } catch (e) {
      return true;
    }
  },
  hasAgentMode() {
    return localStorage.getItem('agentMode') || false;
  },
  getAgentModeUser() {
    return this.hasAgentMode()
      ? JSON.parse(localStorage.getItem('agentModeUser'))
      : null;
  },
  t(category, id, key) {
    let cache = Store.getters.cache;

    if (cache.translations[category]) {
      let index = cache.translations[category].findIndex(
        (item) => item.id == id
      );
      if (index != -1) {
        if (cache.translations[category][index].translations?.length > 0) {
          let languageIndex = cache.translations[category][
            index
          ].translations.findIndex((item) => item[language]);
          return (
            (languageIndex != -1 &&
              cache.translations[category][index].translations[languageIndex][
                language
              ][key]) ||
            cache.translations[category][index].default[key]
          );
        }
        return cache.translations[category][index].default[key];
      }
    }
    return '';
  },
  clearCache() {
    Store.commit('clearCache');
  },
  settings(param) {
    let cache = Store.getters.cache;

    if (cache) {
      if (param) {
        let index = cache.settings.findIndex((item) => item.key == param);
        return index != -1 ? cache.settings[index].value : param;
      } else {
        return cache.settings;
      }
    }
    return null;
  },
  getEnumByID(category, id) {
    if (Store.getters.enums[category]) {
      let enumOb = Store.getters.enums[category].find(
        (item) => item.value == id
      );
      return enumOb;
    }
    return {};
  },
  getEnumByKey(category, key) {
    if (Store.getters.enums[category]) {
      let enumOb = Store.getters.enums[category].find(
        (item) => item.key == key
      );
      return enumOb;
    }
    return {};
  },
  getEnums(category) {
    if (Store.getters.enums[category]) return Store.getters.enums[category];
    return [];
  },
  getEnumList(func) {
    if (Store.getters.enums.length == 0) {
      this.get(
        'supports/enum-list',
        {},
        (response) => {
          Store.commit('setEnums', response.data.data);
          func();
        },
        (code, errors) => {}
      );
    } else {
      func();
    }
  },
  getCache(func) {
    let cache = Store.getters.cache;
    let time = new Date().getTime();

    if (
      func === true ||
      !cache ||
      !cache.version ||
      !cache.time ||
      time - new Date(cache.time).getTime() > 60 * 1000
    ) {
      this.get(
        'cache/version',
        {},
        (response) => {
          let ver = response.data.data;
          if (
            func === true ||
            !cache ||
            !cache.version ||
            parseInt(cache.version) < parseInt(ver)
          ) {
            this.create({
              customUrl: false,
              type: 'GET',
              url: 'cache',
              data: {},
              callback: (response) => {
                let c = response.data.data;
                c.version = ver;
                c.time = time;
                Store.commit('setCache', response.data.data);
                setTimeout(() => {
                  func();
                });
              },
              callbackErrors: (code, errors) => {
                func();
              },
            });
          } else {
            func();
          }
        },
        (code, errors) => {
          func();
        }
      );
    } else {
      func();
    }
  },
  continueActivity(errors) {
    let activity = errors[0].activity;
    let activityModule =
      activity.ownerable_type?.split('\\')[2]?.toLowerCase() || null;
    Store.commit('setActivity', errors[0].activity);
    if (activityModule && modules[activityModule + '.show']) {
      let url = modules[activityModule + '.show']?.path.replace(
        ':id',
        activity.ownerable_id
      );
      router.push(url);
    }
  },
  create(props) {
    let data = props.type !== 'GET' ? props.data : null;
    let params = props.type === 'GET' ? props.data : null;
    let callback =
      typeof props.callback === 'function' ? props.callback : () => {};
    let callbackErrors =
      typeof props.callbackErrors === 'function'
        ? props.callbackErrors
        : () => {};
    let headers = {
      Authorization: 'Bearer ' + (this.user('api_token') || ''),
      'Content-Type': props.multipart
        ? 'multipart/form-data'
        : 'application/json',
      Accept: 'application/json',
      'X-Prefix': 'admin',
    };

    // Set headers
    if (params?.headers) {
      headers = {
        ...headers,
        ...params.headers,
      };
      delete params.headers;
    }

    // Set agent mode headers
    if (this.inIframe() && this.hasAgentMode()) {
      headers.impersonate = this.getAgentModeUser().id;
    }

    // Send request
    Axios({
      method: props.type,
      mode: 'no-cors',
      url: process.env.VUE_APP_API_ENDPOINT + props.url,
      data,
      params,
      headers: headers,
    })
      .then((response) => {
        callback(response);
      })
      .catch((error) => {
        if (error.response) {
          if (error.response.status === 422) {
            if (error.response.data.errors[0]?.key == 'tfa_required') {
              Emitter.emit('openPreferences', {
                activeMenu: 'account',
                tfaRequired: true,
              });
              callbackErrors(0, []);
              return;
            } else if (error.response.data.errors[0]?.key == 'check_email') {
              Emitter.emit('emailVerification');
              callbackErrors(0, []);
              return;
            } else if (
              error.response.data.errors[0]?.key == 'user_is_not_active'
            ) {
              Emitter.emit('logout');
              callbackErrors(0, []);
              return;
            } else if (error.response.data.errors[0]?.key == 'activity_error') {
              this.continueActivity(error.response.data.errors);
              return;
            }
          } else if (error.response.status === 401) {
            Emitter.emit('logout');
          } else if (error.response.status === 403) {
            Emitter.emit('changePasswordRequired');
          } else if (error.response.status === 429) {
            ElMessage.warning(
              'You sent too many requests. Try again after a few seconds.'
            );
          } else if (error.response.status === 500) {
            /*else if (error.response.status === 409) {
                  ElMessage.warning('Ulaşmaya çalıştığınız istek sistemde yer almıyor.')
              }*/
            /*else if (error.response.status === 404) {
                  ElMessage.warning('Ulaşmaya çalıştığınız istek sistemde yer almıyor.')
              } */
            //ElMessage.error(error.response.data.errors[0].message);
          } else if (error.response.status === 503) {
            ElMessage.error(
              'Your session was blocked because you made too many bad requests.'
            );
          } else {
            try {
              ElMessage.error(error.response.data.errors[0].message);
            } catch (e) {
              Emitter.emit('apiError', error.response.data);
            }
          }
          callbackErrors(error.response.status, error.response.data.errors);
        } else if (error.request) {
          ElMessage.error(
            'The page you want to reach is not responding, your session is blocked or such a page may not be hosted on the server.'
          );
          callbackErrors(0, []);
        } /*else {     
        ElMessage.error('Bilinmeyen bir sorunla karşılaşıldı.')
        callbackErrors(0, []);
      }*/
      });
  },
};

export default API;
