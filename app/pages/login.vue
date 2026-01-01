<script setup lang="ts">
definePageMeta({
  layout: 'auth'
})

const supabase = useSupabaseClient()
const router = useRouter()

const credentials = ref({
  email: '',
  password: ''
})

const loading = ref(false)
const error = ref<string | null>(null)

const handleLogin = async () => {
  loading.value = true
  error.value = null

  try {
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: credentials.value.email,
      password: credentials.value.password
    })

    if (signInError) throw signInError

    router.push('/')
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Une erreur est survenue lors de la connexion'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="w-full max-w-md mx-auto">
    <div class="mb-8 text-center">
      <div class="flex justify-center mb-6">
        <img 
          src="/logo.png" 
          alt="Sodeza Tours Logo" 
          class="w-auto h-20"
        >
      </div>
      <h1 class="text-3xl font-bold text-gray-900">Administration</h1>
      <p class="text-gray-600 mt-2">
        Connectez-vous pour accéder au tableau de bord
      </p>
    </div>

    <div class="bg-white py-8 px-10 shadow-sm rounded-lg border border-gray-200">
      <form class="space-y-6" @submit.prevent="handleLogin">
        <div v-if="error" class="p-3 bg-red-50 border border-red-200 rounded-md">
          <p class="text-sm text-red-600">{{ error }}</p>
        </div>

        <div class="space-y-4">
          <div>
            <label for="email" class="block text-sm font-medium text-gray-900 mb-1">Email</label>
            <input
              id="email"
              v-model="credentials.email"
              type="email"
              autocomplete="email"
              required
              :disabled="loading"
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 disabled:opacity-50"
            >

          </div>

          <div>
            <label for="password" class="block text-sm font-medium text-gray-900 mb-1">Mot de passe</label>
            <input
              id="password"
              v-model="credentials.password"
              type="password"
              autocomplete="current-password"
              required
              :disabled="loading"
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 disabled:opacity-50"
            >
          </div>
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full px-4 py-2 bg-primary-500 text-white font-medium rounded-md hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <span v-if="loading" class="flex items-center justify-center">
            <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
            </svg>
            Connexion en cours...
          </span>
          <span v-else>Se connecter</span>
        </button>
      </form>
    </div>
  </div>
</template>
