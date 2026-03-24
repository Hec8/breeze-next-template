const Loading = () => {
    return (
        <div
            className="flex min-h-screen w-full flex-col items-center justify-center gap-3 bg-gray-100"
            role="status"
            aria-live="polite">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-gray-700" />
            <p className="text-sm text-gray-600">Chargement...</p>
        </div>
    )
}

export default Loading
