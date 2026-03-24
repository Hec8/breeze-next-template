export const apiConfig = {
    baseUrl:
        process.env.NEXT_PUBLIC_API_BASE_URL ||
        process.env.NEXT_PUBLIC_BACKEND_URL ||
        'http://localhost:8000',
    timeoutMs: 15000,
}
