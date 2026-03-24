import Axios from 'axios'
import { apiConfig } from '@/config/api'

const axios = Axios.create({
    baseURL: apiConfig.baseUrl,
    timeout: apiConfig.timeoutMs,
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
        Accept: 'application/json',
    },
    withCredentials: true,
    withXSRFToken: true,
})

axios.interceptors.response.use(
    response => response,
    error => {
        if (
            process.env.NEXT_PUBLIC_ENABLE_API_DEBUG === 'true' &&
            typeof window !== 'undefined'
        ) {
            console.warn('[API Error]', {
                message: error?.message,
                status: error?.response?.status,
                url: error?.config?.url,
                method: error?.config?.method,
            })
        }

        return Promise.reject(error)
    },
)

export const getStatusCode = error => error?.response?.status

export const getValidationErrors = error =>
    error?.response?.data?.errors || {}

export const getApiMessage = error =>
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    'Une erreur est survenue. Veuillez réessayer.'

export default axios
