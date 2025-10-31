<template>
	<app-form-row :label="$t('view.role.name')">
		<el-input :autofocus="true" v-model="form.name"></el-input>
	</app-form-row>
	<app-form-row
		:label="$t('view.role.description')"
		:description="$t('view.role.description_description')"
	>
		<el-input
			:maxlength="
				!currentUser.settings.developer['disable_word_limit'] ? 256 : false
			"
			:show-word-limit="
				!currentUser.settings.developer['disable_word_limit'] ? true : false
			"
			type="textarea"
			v-model="form.description"
			:autosize="{ minRows: 3, maxRows: 10 }"
		></el-input>
	</app-form-row>
</template>

<script>
import FormComponentMixin from "@/mixins/FormComponent";
import { mapGetters } from "vuex";

export default {
	mixins: [FormComponentMixin],
	computed: {
		...mapGetters(["currentUser"]),
	},
};
</script>
