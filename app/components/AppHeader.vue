<script setup lang="ts">
</script>

<template>
  <UDashboardToolbar>
    <template #left>
      <!-- Breadcrumb ou titre de page -->
    </template>

    <template #right>
      <UButton
        icon="i-lucide-bell"
        color="neutral"
        variant="ghost"
        :badge="3"
      />
    </template>
  </UDashboardToolbar>
</template>
