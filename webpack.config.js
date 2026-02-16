module.exports = {
  devServer: {
    proxy: {
      '/api': {
        target: 'https://secrab.store',
        changeOrigin: true,
        pathRewrite: { '^/api': '' },
      },
    },
  },
};