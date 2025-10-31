<template>
  <app-empty v-if="currentUser.settings.favorites.length === 0"></app-empty>
  <div v-else>
    <app-list-action
      :label="$t('layout.favorites.clear_favorites')"
      icon="star"
      :description="$t('layout.favorites.clear_favorites_description')"
      :flexible="true">
      <app-button color="default" @click="clearFavorites" :flexible="true">
        {{ $t("component.preferences.favorites_clear") }}
        <ion-icon name="trash-outline" class="ml-1"></ion-icon>
      </app-button>
    </app-list-action>
    <app-button color="default" @click="clearFavorites" :flexible="true">
      {{ $t("component.preferences.favorites_clear") }}
      <ion-icon name="trash-outline" class="ml-1"></ion-icon>
    </app-button>
    <!-- <draggable
                  v-model="currentUser.settings.favorites"
                  group="favorites"
                >
                  <template #item="{ element }">
                    <app-list-action
                      v-for="item in currentUser.settings.favorites"
                      :label="item.title"
                      :icon="
                        item.type === 'internal' ? item.icon : 'external-link'
                      "
                      :description="item.type !== 'internal' ? item.url : false"
                    >
                      <div style="width: 120px">
                        <el-popover
                          placement="right"
                          width="350"
                          trigger="click"
                        >
                          <div class="p-2 pt-0">
                            <template>
                              <app-form-row label="Bağlantı Türü">
                                <el-radio-group v-model="item.type">
                                  <el-radio label="internal" border
                                    >Dahili Bağlantı</el-radio
                                  >
                                  <el-radio label="external" border
                                    >Harici Bağlantı</el-radio
                                  >
                                </el-radio-group>
                              </app-form-row>
                              <app-form-row label="Bağlatı">
                                <el-input
                                  v-if="item.type === 'internal'"
                                  v-model="item.url"
                                ></el-input>
                                <el-input
                                  v-else
                                  v-model="item.url"
                                  @change="setName(0)"
                                >
                                  <template v-slot:suffix>
                                    <img
                                      class="el-input__image"
                                      :src="getFavicon(item.url)"
                                      alt=""
                                    />
                                  </template>
                                </el-input>
                              </app-form-row>
                              <app-form-row label="Başlık">
                                <el-input v-model="item.title"></el-input>
                              </app-form-row>
                              <app-form-row
                                v-if="item.type === 'internal'"
                                label="Icon"
                              >
                                <app-form-icon-input
                                  v-model="item.icon"
                                ></app-form-icon-input>
                              </app-form-row>
                              <app-form-row
                                v-if="item.type === 'internal'"
                                label="Yeni Sekmede Aç"
                              >
                                <el-switch></el-switch>
                              </app-form-row>
                            </template>
                          </div>
                          <div class="text-right mt-1">
                            <app-button color="default" class="mr-1" @click=""
                              >Vazgeç
                            </app-button>
                            <app-button color="primary" @click=""
                              >Kaydet</app-button
                            >
                          </div>
                          <template #reference>
                            <el-button type="text" class="mr-1">
                              <ion-icon name="create-outline"></ion-icon>
                            </el-button>
                          </template>
                        </el-popover>

                        <el-button type="text" class="mr-1">
                          <ion-icon name="trash-outline"></ion-icon>
                        </el-button>
                        <el-button type="text">
                          <ion-icon name="menu-outline"></ion-icon>
                        </el-button>
                      </div>
                    </app-list-action>
                  </template>
                </draggable>
                <div class="px-4">
                  <small
                    >Favorilerinizi sürükleyip bırakarak
                    sıralayabilirsiniz.</small
                  >
                </div> -->
  </div>
</template>
<script>
import PreferencesComponent from "./../../../mixins/PreferencesComponent";
import draggable from "vuedraggable";
export default {
  components: {
    draggable,
  },
  data() {
    return {};
  },
  computed: {},
  methods: {
    clearFavorites() {
      this.currentUser.settings.favorites = [];
      this.updateSettings();
    },
    getFavicon(url) {
      return "https://s2.googleusercontent.com/s2/favicons?domain_url=" + url;
    },
  },
  mixins: [PreferencesComponent],
};
</script>
