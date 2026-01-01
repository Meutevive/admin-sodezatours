<script setup lang="ts">
definePageMeta({
  layout: 'default'
})
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-3xl font-bold">Dashboard</h1>
      <p class="text-gray-600 dark:text-gray-400 mt-2">
        Bienvenue sur votre interface d'administration SodezaTours
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <UCard>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600 dark:text-gray-400">Réservations</p>
            <p class="text-2xl font-bold mt-1">0</p>
          </div>
          <UIcon name="i-lucide-calendar" class="size-10 text-blue-500" />
        </div>
      </UCard>

      <UCard>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600 dark:text-gray-400">Circuits</p>
            <p class="text-2xl font-bold mt-1">0</p>
          </div>
          <UIcon name="i-lucide-map" class="size-10 text-green-500" />
        </div>
      </UCard>

      <UCard>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600 dark:text-gray-400">Activités</p>
            <p class="text-2xl font-bold mt-1">0</p>
          </div>
          <UIcon name="i-lucide-sparkles" class="size-10 text-purple-500" />
        </div>
      </UCard>

      <UCard>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600 dark:text-gray-400">Clients</p>
            <p class="text-2xl font-bold mt-1">0</p>
          </div>
          <UIcon name="i-lucide-users" class="size-10 text-orange-500" />
        </div>
      </UCard>
    </div>

    <UCard>
      <template #header>
        <h2 class="text-xl font-semibold">Réservations récentes</h2>
      </template>
      
      <div class="text-center py-8 text-gray-500">
        Aucune réservation pour le moment
      </div>
    </UCard>
  </div>
</template>
