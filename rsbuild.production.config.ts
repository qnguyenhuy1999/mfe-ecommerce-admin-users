import { defineConfig, RsbuildConfig } from "@rsbuild/core";
import path from "path";
import { version } from "./package.json";
import rsbuildConfig from "./rsbuild.config";

const config: RsbuildConfig = {
  ...rsbuildConfig,
  mode: "production",
  tools: {
    ...rsbuildConfig.tools,
    rspack: {
      performance: {
        hints: false,
        maxEntrypointSize: 512000,
        maxAssetSize: 512000,
      },
      output: {
        path: path.resolve(__dirname, "dist"),
        clean: true,
        asyncChunks: true,
        publicPath: "/",
        uniqueName: "mfe-ecommerce-admin-users",
        filename: `mfe-ecommerce-admin-users.v${version}-[contenthash].js`,
        chunkFilename: `mfe-ecommerce-admin-users.v${version}-[contenthash].js`,
      },
    },
  },
};

export default defineConfig(config);
