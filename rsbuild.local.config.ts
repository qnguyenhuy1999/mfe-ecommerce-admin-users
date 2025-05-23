import { defineConfig, RsbuildConfig } from "@rsbuild/core";
import rsbuildConfig from "./rsbuild.config";

const config: RsbuildConfig = {
  ...rsbuildConfig,
  mode: "development",
  dev: {
    hmr: true,
  },
};

export default defineConfig(config);
