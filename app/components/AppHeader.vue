<script setup lang="ts">
const colorMode = useColorMode()
const isDark = computed({
  get: () => colorMode.value === 'dark',
  set: (value) => {
    colorMode.preference = value ? 'dark' : 'light'
  }
})
</script>

<template>
  <UDashboardToolbar>
    <template #left>
      <!-- Breadcrumb ou titre de page -->
    </template>

    <template #right>
      <UToggle v-model="isDark" on-icon="i-lucide-moon" off-icon="i-lucide-sun" />
      
      <UButton
        icon="i-lucide-bell"
        color="neutral"
        variant="ghost"
        :badge="3"
      />
    </template>
  </UDashboardToolbar>
</template>
