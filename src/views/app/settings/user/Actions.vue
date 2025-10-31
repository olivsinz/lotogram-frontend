<template>
	<div class="border-b border-gray-100 mb-4 pb-4 dark:border-dark-700">
		<div class="flex gap-3 flex-col">
			<div class="w-auto">
				<div class="relative">
					<div class="text-center">
						<app-avatar class="" :size="96" :user="form"></app-avatar>
					</div>
				</div>
			</div>
			<div class="flex-1 text-center sm:text-left">
				<h2 class="mb-0 text-center text-lg font-bold">
					{{ form.name }}
				</h2>
				<div class="text-gray-500 text-center dark:text-dark-300">
					<span v-if="form.title" class="text-sm block mb-2">
						{{ form.title.name }}
					</span>
				</div>
				<div class="flex mt-5 gap-3 flex-col">
					<a :href="'mailto:' + form.email">
						<app-button
							:fulled="true"
							color="default"
							class="md:text-xs text-base"
							prefix-icon="at"
						>
							<span class="md:block hidden">{{ $t("send_email") }}</span>
						</app-button>
					</a>
					<el-dropdown @command="handleCommand">
						<app-button :fulled="true" color="default">
							<app-icon name="ellipsis-vertical"></app-icon>
						</app-button>
						<template #dropdown>
							<el-dropdown-menu>
								<el-dropdown-item command="change-password">
									<app-icon name="lock"></app-icon>
									{{ $t("change_password") }}
								</el-dropdown-item>
								<template v-if="form.is_active">
									<el-dropdown-item command="set-passive">
										<app-icon name="ban"></app-icon>
										{{ $t("block") }}
									</el-dropdown-item>
								</template>
								<template v-else>
									<el-dropdown-item command="set-active">
										<app-icon name="ban"></app-icon>
										{{ $t("unblock") }}
									</el-dropdown-item>
								</template>
							</el-dropdown-menu>
						</template>
					</el-dropdown>
				</div>
			</div>
		</div>
	</div>
	<div class="md:p-6 p-3">
		<app-label
			icon="envelope"
			:label="$t('view.user.email')"
			:text="form.email"
		>
			<span class="inline-block w-36 md:w-auto truncate">{{ form.email }}</span>
			<el-popover placement="bottom" trigger="hover" width="320px">
				<template #reference>
					<app-badge
						size="small"
						:color="form.email_verified_at ? 'success' : 'warning'"
						:label="
							form.email_verified_at
								? $t('view.user.verified')
								: $t('view.user.not_verified')
						"
						prefix-icon="badge-check"
					></app-badge>
				</template>
				<div class="p-5 text-center">
					<template v-if="form.email_verified_at">
						<h6 class="font-bold mb-2 text-md text-gray-900 dark:text-dark-50">
							{{ $t("view.user.email_verification_title") }}
						</h6>
						<span class="text-xs mb-4 block">
							{{ $t("view.user.email_verification_text") }}
						</span>
						<app-button
							color="warning"
							type="light"
							prefix-icon="sync-alt"
							@click="updateEmailVerification(false)"
						>
							{{ $t("view.user.email_verification_button") }}
						</app-button>
					</template>
					<template v-else>
						<h6 class="font-bold mb-2 text-md text-gray-900 dark:text-dark-50">
							{{ $t("view.user.email_not_verification_title") }}
						</h6>
						<span class="text-xs mb-4 block">
							{{ $t("view.user.email_not_verification_text") }}
						</span>
						<app-button
							color="primary"
							type="light"
							prefix-icon="badge-check"
							@click="updateEmailVerification(true)"
						>
							{{ $t("view.user.email_not_verification_button") }}
						</app-button>
					</template>
				</div>
			</el-popover>
		</app-label>
	</div>
</template>
<script>
import moment from "moment";
import API from "../../../../utils/API";
import Modal from "./../../../../components/app/Modal.vue";
import { modules } from "./../../../../constans/config";

export default {
	props: {
		form: {
			type: Object,
			default: () => ({}),
		},
	},
	components: {
		Modal,
	},
	data() {
		return {
			activeTab: "permissions",
			errors: [],
			changePasswordErrors: [],
			passwordResetModalVisible: false,
			roleErrors: [],
			permissionErrors: [],
			history: [],
		};
	},
	computed: {
		modules: () => {
			return modules;
		},
	},
	methods: {
		handleCommand(key) {
			if (key == "set-passive") {
				this.updateStatus(false);
			} else if (key == "set-active") {
				this.updateStatus(true);
			} else if (key == "change-password") {
				this.passwordResetModalVisible = true;
			}
		},
		updateStatus(status) {
			this.$api.put(
				"users/" + this.form.id,
				{ is_active: status },
				() => {
					this.form.is_active = status;
					this.errors = [];
					status
						? this.$message.success(this.$t("activeted"))
						: this.$message.success(this.$t("deactiveted"));
				},
				(code, errors) => {
					this.errors = errors;
				}
			);
		},
		updateEmailVerification(status) {
			let verified_at = null;
			if (status) {
				verified_at = new moment().format();
			}
			this.$api.put(
				"users/" + this.form.id,
				{ email_verified_at: verified_at },
				() => {
					this.form.email_verified_at = verified_at;
					this.errors = [];
				},
				(code, errors) => {
					this.errors = errors;
				}
			);
		},
		changePassword() {
			this.$api.put(
				"users/" + this.form.id,
				{
					password: this.form.password,
					password_repeat: this.form.password_repeat,
				},
				() => {
					this.$message.success(this.$t("view.user.change_password_success"));
					this.changePasswordErrors = [];
					this.passwordResetModalVisible = false;
				},
				(code, errors) => {
					this.changePasswordErrors = errors;
				}
			);
		},
	},
};
</script>
