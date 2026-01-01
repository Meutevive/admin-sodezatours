<template>
  <UDashboardGroup>
    <AppSidebar />

    <UDashboardPanel>
      <AppHeader />
      
      <UDashboardPanelContent>
        <slot />
      </UDashboardPanelContent>
    </UDashboardPanel>
  </UDashboardGroup>
</template>
