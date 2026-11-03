const path = require('path');

module.exports = {
  mode: 'development',
  entry: './src/main/server.ts',
  target: 'node',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'server.js',
    clean: true,
  },
  resolve: {
    extensions: ['.ts', '.js'],
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: {
          loader: 'ts-loader',
          options: {
            // 🟢 This stops ts-loader from trying to type-check unbundled static browser assets
            transpileOnly: true,
          }
        },
        exclude: /node_modules/,
      },
    ],
  },
};