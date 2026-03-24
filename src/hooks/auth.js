import useSWR from 'swr'
import axios, { getApiMessage, getStatusCode, getValidationErrors } from '@/lib/axios'
import { useCallback, useEffect } from 'react'
import { useParams, usePathname, useRouter } from 'next/navigation'

export const useAuth = ({ middleware, redirectIfAuthenticated } = {}) => {
    const router = useRouter()
    const params = useParams()
    const pathname = usePathname()

    const { data: user, error, mutate } = useSWR('/api/user', () =>
        axios
            .get('/api/user')
            .then(res => res.data)
            .catch(error => {
                if (getStatusCode(error) !== 409) throw error

                router.push('/verify-email')
            }),
    )

    const isLoadingUser = !user && !error

    const csrf = () => axios.get('/sanctum/csrf-cookie')

    const withValidation = async ({
        action,
        setErrors = () => {},
        setStatus = () => {},
        onSuccess,
    }) => {
        setErrors({})
        setStatus(null)

        try {
            await action()
            if (onSuccess) await onSuccess()
            return { success: true }
        } catch (error) {
            if (getStatusCode(error) === 422) {
                setErrors(getValidationErrors(error))
                return { success: false, type: 'validation', error }
            }

            setStatus(getApiMessage(error))
            return { success: false, type: 'request', error }
        }
    }

    const register = async ({ setErrors, ...props }) => {
        await csrf()

        return withValidation({
            setErrors,
            action: () => axios.post('/register', props),
            onSuccess: () => mutate(),
        })
    }

    const login = async ({ setErrors, setStatus, ...props }) => {
        await csrf()

        return withValidation({
            setErrors,
            setStatus,
            action: () => axios.post('/login', props),
            onSuccess: () => mutate(),
        })
    }

    const forgotPassword = async ({ setErrors, setStatus, email }) => {
        await csrf()

        return withValidation({
            setErrors,
            setStatus,
            action: async () => {
                const response = await axios.post('/forgot-password', { email })
                setStatus(response?.data?.status || 'Lien de réinitialisation envoyé.')
            },
        })
    }

    const resetPassword = async ({ setErrors, setStatus, ...props }) => {
        await csrf()

        return withValidation({
            setErrors,
            setStatus,
            action: async () => {
                const response = await axios.post('/reset-password', {
                    token: params?.token,
                    ...props,
                })
                router.push('/login?reset=' + btoa(response?.data?.status || 'Mot de passe réinitialisé.'))
            },
        })
    }

    const resendEmailVerification = ({ setStatus = () => {} }) => {
        return axios
            .post('/email/verification-notification')
            .then(response =>
                setStatus(response?.data?.status || 'verification-link-sent'),
            )
            .catch(error => setStatus(getApiMessage(error)))
    }

    const logout = useCallback(async () => {
        if (!error) {
            await axios.post('/logout').finally(() => mutate(undefined, false))
        }

        router.replace('/login')
    }, [error, mutate, router])

    const hasRole = (...roles) => {
        if (!user) return false

        const userRoles = [user.role, ...(user.roles || [])].filter(Boolean)
        return roles.some(role => userRoles.includes(role))
    }

    useEffect(() => {
        if (middleware === 'guest' && redirectIfAuthenticated && user) {
            router.push(redirectIfAuthenticated)
            return
        }

        if (middleware === 'auth' && user && !user.email_verified_at) {
            router.push('/verify-email')
            return
        }

        if (pathname === '/verify-email' && user?.email_verified_at) {
            router.push(redirectIfAuthenticated)
            return
        }

        if (middleware === 'auth' && error) logout()
    }, [user, error, pathname, middleware, redirectIfAuthenticated, router, logout])

    return {
        user,
        isLoadingUser,
        register,
        login,
        forgotPassword,
        resetPassword,
        resendEmailVerification,
        logout,
        hasRole,
        refreshUser: mutate,
    }
}
