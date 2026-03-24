module.exports = {
    root: true,
    extends: ['next/core-web-vitals', 'prettier'],
    rules: {
        'no-console': ['warn', { allow: ['warn', 'error'] }],
        'linebreak-style': ['error', 'unix'],
        semi: ['error', 'never']
    },
}
