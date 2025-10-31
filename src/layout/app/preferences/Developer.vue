<template>
  <app-list-action
    :label="$t('layout.developer.disable_word_limit')"
    icon="00"
    :description="$t('layout.developer.disable_word_limit_description')">
    <el-switch
      v-model="currentUser.settings.developer['disable_word_limit']"
      @input="updateSettings"></el-switch>
  </app-list-action>
</template>
<script>
import PreferencesComponent from "./../../../mixins/PreferencesComponent";
export default {
  data() {
    return {};
  },
  computed: {},
  methods: {},
  mixins: [PreferencesComponent],
};
</script>
