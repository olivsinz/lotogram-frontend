var webpack = require('webpack');
const packageJson = require('./package.json');
const { defineConfig } = require('@vue/cli-service');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const outputDirectory = `dist/${process.env.VUE_APP_MODE}`;

module.exports = defineConfig({
  lintOnSave: false,
  transpileDependencies: true,
  publicPath: process.env.VUE_APP_BASE_URL,
  outputDir: outputDirectory,
  pages: {
    index: {
      entry: 'src/main.js',
      template: 'public/index.html',
      filename: 'index.html',
    },
  },
  devServer: {
    hot: 'only',
    open: true,
    host: '0.0.0.0',
    static: {
      directory: outputDirectory,
      staticOptions: {},
      serveIndex: true,
      watch: true,
    },
    client: {
      logging: 'warn',
      overlay: true,
    },
  },
  productionSourceMap: false,
  assetsDir: './assets/',
  configureWebpack: {
    output: {
      filename: '[name].[hash].js',
      chunkFilename: '[name].[hash].js',
    },
    plugins: [
      new webpack.DefinePlugin({
        mode:
          process.env.VUE_APP_MODE !== 'development'
            ? 'production'
            : 'development',
        'process.env.VERSION': JSON.stringify(packageJson.version),
        'process.env.BUILD_DATE': JSON.stringify(new Date().toISOString()),
      }),
      new CopyWebpackPlugin({
        patterns: [
          { from: 'src/assets/images', to: 'assets/img' },
          { from: 'src/assets/css', to: 'assets/css' },
        ],
      }),
    ],
  },
  pluginOptions: {
    i18n: {
      locale: 'en',
      fallbackLocale: 'en',
      localeDir: 'locales',
      enableInSFC: true,
    },
  },
});
