<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const navigation: NavigationMenuItem[][] = [[
  {
    label: 'Dashboard',
    to: '/',
    icon: 'i-lucide-layout-dashboard',
  },
  {
    label: 'Destinations',
    icon: 'i-lucide-map-pin',
    children: [
      { label: 'Toutes les destinations', to: '/destinations' },
      { label: 'Ajouter une destination', to: '/destinations/create' },
      { label: 'Îles du Barlavento', to: '/destinations/barlavento' },
      { label: 'Îles du Sotavento', to: '/destinations/sotavento' },
    ],
  },
  {
    label: 'Activités',
    icon: 'i-lucide-activity',
    children: [
      { label: 'Toutes les activités', to: '/activities' },
      { label: 'Ajouter une activité', to: '/activities/create' },
      { label: 'Sports nautiques', to: '/activities/water-sports' },
      { label: 'Aventure terrestre', to: '/activities/adventure' },
      { label: 'Culture & Patrimoine', to: '/activities/culture' },
    ],
  },
  {
    label: 'Circuits',
    icon: 'i-lucide-route',
    children: [
      { label: 'Tous les circuits', to: '/circuits' },
      { label: 'Ajouter un circuit', to: '/circuits/create' },
      { label: 'Circuits découverte', to: '/circuits/discovery' },
      { label: 'Tours régionaux', to: '/circuits/regional' },
    ],
  },
  {
    label: 'Événements',
    icon: 'i-lucide-calendar',
    children: [
      { label: 'Tous les événements', to: '/events' },
      { label: 'Ajouter un événement', to: '/events/create' },
      { label: 'Événements à venir', to: '/events/upcoming' },
      { label: 'Événements passés', to: '/events/past' },
    ],
  },
  {
    label: 'Réservations',
    icon: 'i-lucide-book-open',
    children: [
      { label: 'Réservations d\'activités', to: '/reservations/activities' },
      { label: 'Réservations de circuits', to: '/reservations/circuits' },
      { label: 'Réservations d\'événements', to: '/reservations/events' },
      { label: 'Demandes de devis à la carte', to: '/reservations/a-la-carte' },
      { label: 'En attente', to: '/reservations/pending' },
      { label: 'Confirmées', to: '/reservations/confirmed' },
      { label: 'Annulées', to: '/reservations/cancelled' },
    ],
  },
  {
    label: 'Galerie',
    icon: 'i-lucide-camera',
    children: [
      { label: 'Toutes les photos', to: '/gallery' },
      { label: 'Ajouter des photos', to: '/gallery/upload' },
      { label: 'Albums', to: '/gallery/albums' },
      { label: 'Photos en vedette', to: '/gallery/featured' },
    ],
  },
  {
    label: 'Clients',
    icon: 'i-lucide-users',
    children: [
      { label: 'Tous les clients', to: '/clients' },
      { label: 'Clients VIP', to: '/clients/vip' },
      { label: 'Témoignages', to: '/clients/testimonials' },
    ],
  },
  {
    label: 'Contenu',
    icon: 'i-lucide-file-text',
    children: [
      { label: 'Pages', to: '/content/pages' },
      { label: 'Blog', to: '/content/blog' },
      { label: 'FAQ', to: '/content/faq' },
      { label: 'Mentions légales', to: '/content/legal' },
    ],
  },
], [
  {
    label: 'Statistiques',
    icon: 'i-lucide-bar-chart-3',
    to: '/analytics',
  },
  {
    label: 'Paiements',
    icon: 'i-lucide-credit-card',
    children: [
      { label: 'Transactions', to: '/payments' },
      { label: 'Remboursements', to: '/payments/refunds' },
      { label: 'Configuration', to: '/payments/settings' },
    ],
  },
  {
    label: 'Communication',
    icon: 'i-lucide-mail',
    children: [
      { label: 'Newsletter', to: '/communication/newsletter' },
      { label: 'Emails automatiques', to: '/communication/automated' },
      { label: 'Notifications', to: '/communication/notifications' },
    ],
  },
  {
    label: 'Paramètres',
    icon: 'i-lucide-settings',
    children: [
      { label: 'Général', to: '/settings' },
      { label: 'SEO', to: '/settings/seo' },
      { label: 'Traductions', to: '/settings/translations' },
      { label: 'Sauvegardes', to: '/settings/backups' },
    ],
  },
]]

const user = useSupabaseUser()
const supabase = useSupabaseClient()

const handleLogout = async () => {
  await supabase.auth.signOut()
  navigateTo('/login')
}
</script>

<template>
  <UDashboardSidebar collapsible resizable :ui="{ footer: 'border-t border-default' }">
    <template #header="{ collapsed }">
      <div v-if="!collapsed" class="flex items-center space-x-3">
        <div class="w-8 h-8 bg-linear-to-r from-blue-600 to-teal-600 rounded-lg flex items-center justify-center">
          <UIcon name="i-lucide-globe" class="size-5 text-white" />
        </div>
        <div>
          <h1 class="text-sm font-bold">SodezaTours</h1>
          <p class="text-xs text-gray-500 dark:text-gray-400">Administration</p>
        </div>
      </div>
      <UIcon v-else name="i-lucide-globe" class="size-5 text-primary mx-auto" />
    </template>

    <template #default="{ collapsed }">
      <UNavigationMenu
        :collapsed="collapsed"
        :items="navigation[0]"
        orientation="vertical"
      />

      <UNavigationMenu
        :collapsed="collapsed"
        :items="navigation[1]"
        orientation="vertical"
        class="mt-auto"
      />
    </template>

    <template #footer="{ collapsed }">
      <UDropdown
        :items="[[
          { label: 'Paramètres', icon: 'i-lucide-settings', to: '/settings' },
          { label: 'Se déconnecter', icon: 'i-lucide-log-out', click: handleLogout }
        ]]"
        :popper="{ placement: 'top' }"
      >
        <UButton
          :label="collapsed ? undefined : user?.email || 'Admin'"
          icon="i-lucide-user"
          color="neutral"
          variant="ghost"
          class="w-full"
          :block="collapsed"
          truncate
        />
      </UDropdown>
    </template>
  </UDashboardSidebar>
</template>
