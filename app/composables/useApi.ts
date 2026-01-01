export const useApi = () => {
    const config = useRuntimeConfig()
    const supabase = useSupabaseClient()

    const apiCall = async <T>(
        endpoint: string,
        options: {
            method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
            body?: Record<string, unknown> | unknown[]
            params?: Record<string, string | number | boolean>
        } = {}
    ): Promise<T> => {
        const { method = 'GET', body, params } = options

        // Récupérer le token Supabase
        const { data: { session } } = await supabase.auth.getSession()
        const token = session?.access_token

        const headers: HeadersInit = {
            'Content-Type': 'application/json',
        }

        if (token) {
            headers['Authorization'] = `Bearer ${token}`
        }

        const url = new URL(`${config.public.apiBase}${endpoint}`)
        if (params) {
            Object.keys(params).forEach(key =>
                url.searchParams.append(key, String(params[key]))
            )
        }

        const response = await fetch(url.toString(), {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined,
        })

        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`)
        }

        return response.json()
    }

    return {
        get: <T>(endpoint: string, params?: Record<string, string | number | boolean>) =>
            apiCall<T>(endpoint, { method: 'GET', params }),

        post: <T>(endpoint: string, body: Record<string, unknown> | unknown[]) =>
            apiCall<T>(endpoint, { method: 'POST', body }),

        put: <T>(endpoint: string, body: Record<string, unknown> | unknown[]) =>
            apiCall<T>(endpoint, { method: 'PUT', body }),

        delete: <T>(endpoint: string) =>
            apiCall<T>(endpoint, { method: 'DELETE' }),

        patch: <T>(endpoint: string, body: Record<string, unknown> | unknown[]) =>
            apiCall<T>(endpoint, { method: 'PATCH', body }),
    }
}
