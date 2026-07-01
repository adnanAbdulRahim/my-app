const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
  app.use(
    '/reddit',
    createProxyMiddleware({
      target: 'https://www.reddit.com',
      changeOrigin: true,
      secure: true,
      pathRewrite: {
        '^/reddit': '',
      },
    })
  );
};
