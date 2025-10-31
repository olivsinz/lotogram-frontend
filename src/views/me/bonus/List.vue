<template>
  <app-list ref="transactions" :perPage="5" url="me/bonuses">
    <template v-slot="scope">
      <div
        class="flex items-center space-x-4 py-4 border-b last:border-none border-zinc-800"
      >
        <div class="w-auto">
          <div
            class="rounded-lg h-12 w-12 flex items-center justify-center bg-gradient-to-br from-indigo-600 to-indigo-800"
          >
            <app-icon name="gift" class="text-2xl"></app-icon>
          </div>
        </div>
        <div class="flex-1">
          <h2 class="font-bold text-sm">
            {{ scope.row.name }}
          </h2>
          <small class="text-zinc-500">
            <app-badge
              prefix-icon="messages"
              class="mr-3"
              type="text"
              :label="scope.row.description"
            ></app-badge>
          </small>
        </div>
        <div class="w-24 flex flex-col items-end text-right">
          <h2 class="price text-md text-green-600">
            {{ $formatter.price(scope.row.amount) }}
          </h2>
        </div>
      </div>
    </template>
  </app-list>
</template>