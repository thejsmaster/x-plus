import typescript from "@rollup/plugin-typescript";
import commonjs from "@rollup/plugin-commonjs";
import resolve from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import obfuscatorPlugin from "rollup-plugin-obfuscator";

export default {
  input: "index.ts",
  output: {
    file: "index.js",
    format: "cjs",
    sourcemap: false,
  },
  plugins: [
    typescript(), // handle TypeScript files
    commonjs(), // convert CommonJS modules to ES6
    resolve(), // resolve node_modules
    terser(), // Minifies the JavaScript
    obfuscatorPlugin({
      // Obfuscation settings (optional)
      compact: true, // Compresses the obfuscated code
      controlFlowFlattening: true, // Introduces control flow obfuscation
      deadCodeInjection: true, // Inserts dead code blocks
      stringArray: true, // Moves string literals into a special array
      stringArrayThreshold: 0.75, // Probability to move strings into stringArray
    }),
  ],
  external: ["react", "react-dom"], // Exclude React and ReactDOM from bundle
};
