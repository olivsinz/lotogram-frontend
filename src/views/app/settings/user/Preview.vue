<template>
	<app-preview class="" :to="'/settings/user/' + id" :url="'users/' + id">
		<template v-slot="scope">
			<div class="flex items-center space-x-3">
				<div class="w-auto">
					<app-avatar :size="44" :user="scope.row"></app-avatar>
				</div>
				<div class="flex-1">
					<h2
						class="mb-0 text-gray-900 dark:text-dark-50 text-lg font-semibold"
					>
						{{ scope.row.first_name }} {{ scope.row.last_name }}
					</h2>
					<small v-if="scope.row.title">{{ scope.row.title.name }}</small>
				</div>
			</div>
			<div class="mt-4">
				<app-label
					:text="scope.row.email"
					:label="$t('view.user.email')"
					icon="at"
				>
					<div class="w-48 truncate">
						{{ scope.row.email }}
					</div>
				</app-label>
			</div>
			<div class="flex mt-4 gap-3">
				<div class="flex-1">
					<a :href="'mailto:' + scope.row.email">
						<app-button color="default" :fulled="true" prefix-icon="at">
							{{ $t("send_email") }}
						</app-button>
					</a>
				</div>
			</div>
			<small class="text-gray-500 dark:text-dark-300 block mt-4">
				<app-badge
					size="mini"
					class="mr-3"
					type="text"
					:label="scope.row.created_at"
					prefix-icon="calendar"
				>
					<app-text-date
						type="created"
						:text="scope.row.created_at"
					></app-text-date>
				</app-badge>
				<app-badge size="mini" type="text" prefix-icon="refresh">
					<app-text-date
						type="updated"
						:text="scope.row.updated_at"
					></app-text-date>
				</app-badge>
			</small>
		</template>
		<template #reference>
			<div>
				<slot></slot>
			</div>
		</template>
	</app-preview>
</template>
<script>
import PreviewComponentMixin from "./../../../../mixins/PreviewComponent";
import { mapGetters } from "vuex";

export default {
	data() {
		return {};
	},
	mixins: [PreviewComponentMixin],
	computed: {
		...mapGetters(["currentUser"]),
	},
};
</script>
