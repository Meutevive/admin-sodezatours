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
      <div class="flex justify-center mb-4">
        <div class="w-16 h-16 bg-linear-to-r from-blue-600 to-teal-600 rounded-lg flex items-center justify-center">
          <UIcon name="i-lucide-globe" class="size-8 text-white" />
        </div>
      </div>
      <h1 class="text-3xl font-bold">Administration</h1>
      <p class="text-gray-600 dark:text-gray-400 mt-2">
        Connectez-vous pour accéder au tableau de bord
      </p>
    </div>

    <UCard>
      <form class="space-y-4" @submit.prevent="handleLogin" >
        <div>
          <label class="block text-sm font-medium mb-1">Email</label>
          <UInput
            v-model="credentials.email"
            type="email"
            placeholder="admin@sodezatours.com"
            icon="i-lucide-mail"
            :disabled="loading"
          />
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">Mot de passe</label>
          <UInput
            v-model="credentials.password"
            type="password"
            placeholder="••••••••"
            icon="i-lucide-lock"
            :disabled="loading"
          />
        </div>

        <UButton
          type="submit"
          block
          size="lg"
          :loading="loading"
        >
          Se connecter
        </UButton>

        <UAlert
          v-if="error"
          color="warning"
          variant="soft"
          :title="error"
          :close-button="{ icon: 'i-lucide-x', color: 'red', variant: 'link' }"
          @close="error = null"
        />
      </form>
    </UCard>
  </div>
</template>
