<template>
  <app-list ref="transactions" :perPage="5" url="me/transactions">
    <template v-slot="scope">
      <div
        class="flex items-center space-x-4 py-4 border-b last:border-none border-zinc-800"
      >
        <div class="w-auto">
          <div
            class="rounded-lg h-12 w-12 flex items-center justify-center bg-gradient-to-br from-indigo-600 to-indigo-800"
          >
            <app-icon
              :name="
                $api.getEnumByID('transaction_purpose', scope.row.purpose)
                  .key == 'in'
                  ? 'arrow-circle-up'
                  : 'arrow-circle-down'
              "
              class="text-2xl"
            ></app-icon>
          </div>
        </div>
        <div class="flex-1">
          <h2 class="font-bold text-sm">
            {{ $api.getEnumByID("transaction_type", scope.row.type).string }}
          </h2>
          <small class="text-zinc-500">
            <app-badge
              v-if="scope.row.method"
              prefix-icon="wallet"
              class="mr-3"
              type="text"
              :label="scope.row.method.name"
            ></app-badge>
            <app-text-date :text="scope.row.created_at"></app-text-date>
          </small>
        </div>
        <div class="w-auto">
          <app-badge color="default" class="text-xs">
            {{
              $api.getEnumByID("transaction_status", scope.row.status).string
            }}
          </app-badge>
        </div>
        <div class="w-24 flex flex-col items-end text-right">
          <h2
            class="price text-md"
            :class="
              $api.getEnumByID('transaction_purpose', scope.row.purpose).key ==
              'in'
                ? 'text-green-600'
                : 'text-red-600'
            "
          >
            <span
              v-html="
                $api.getEnumByID('transaction_purpose', scope.row.purpose)
                  .key == 'in'
                  ? '+'
                  : '-'
              "
            ></span
            >{{ $formatter.price(scope.row.amount) }}
          </h2>
        </div>
      </div>
    </template>
  </app-list>
</template>