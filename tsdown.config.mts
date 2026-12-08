import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/extension.ts"],
  outDir: "out",
  minify: true,
  clean: true,
  fixedExtension: false,
  sourcemap: true,
  target: "node22",
  platform: "node",
  format: "commonjs",
  deps: {
    onlyBundle: false,
    neverBundle: ["vscode"],
    alwaysBundle: [/.*/],
  },
});
