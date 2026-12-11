import path from "node:path";

import HtmlWebpackPlugin from "html-webpack-plugin";

export default {
  mode: "development",
  entry: "./src/index.js",
  output: {
    filename: "main.js",
    path: path.resolve(import.meta.dirname, "dist"),
    clean: true,
  },

  module: {
    rules: [
      {
        test: /\.(png|jpe?g| jpeng|gif|svg|webp)$/i,
                type: "asset/resource",
      },
    ],
  },

  plugins: [

    new HtmlWebpackPlugin({
         template:"./src/index.html",
    }),
  ],
};