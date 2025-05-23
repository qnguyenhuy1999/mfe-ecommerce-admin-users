import { pluginModuleFederation } from "@module-federation/rsbuild-plugin";
import { defineConfig, RsbuildConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import path from "path";

const config: RsbuildConfig = {
  performance: {
    removeConsole: true,
    chunkSplit: {
      strategy: "split-by-experience",
      override: {
        cacheGroups: {
          styles: {
            name: "styles",
            minSize: 0,
            chunks: "all",
            test: /\.(?:css|sass|scss)$/,
            priority: 99,
          },
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@assets": path.resolve(__dirname, "./src/assets"),
      "@common": path.resolve(__dirname, "./src/common"),
      "@components": path.resolve(__dirname, "./src/components"),
      "@hooks": path.resolve(__dirname, "./src/hooks"),
      "@layouts": path.resolve(__dirname, "./src/layouts"),
      "@pages": path.resolve(__dirname, "./src/pages"),
      "@routes": path.resolve(__dirname, "./src/routes"),
      "@stores": path.resolve(__dirname, "./src/stores"),
      "@styles": path.resolve(__dirname, "./src/styles"),
    },
    aliasStrategy: "prefer-tsconfig",
  },
  tools: {
    postcss: {
      postcssOptions: {
        plugins: [require("postcss-preset-env"), require("tailwindcss"), require("autoprefixer")],
      },
    },
  },
  server: {
    port: +process.env.REACT_APP_PORT! || 3006,
  },
  plugins: [
    pluginModuleFederation({
      name: "mfeEcommerceAdminUsers",
      filename: "remoteEntry.js",
      exposes: {
        "./Main": "./src/App",
      },
    }),
    pluginReact(),
  ],
  output: {
    distPath: {
      image: "assets",
      svg: "assets",
      font: "assets",
      media: "assets",
    },
    minify: true,
    cleanDistPath: {
      keep: [/dist\/assets/, /dist\/static\/css/],
    },
  },
};

export default defineConfig(config);
