import globals from "globals";
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import react from "eslint-plugin-react/configs/recommended.js";

export default [
  // 1. Global ignores
  {
    ignores: ["node_modules/", "dist/", ".vite/"],
  },

  // 2. Base configs for all files
  js.configs.recommended,
  ...tseslint.configs.recommended,

  // 3. React specific config for src files
  {
    files: ["src/**/*.{ts,tsx}"],
    ...react,
    languageOptions: {
      ...react.languageOptions,
      globals: {
        ...globals.browser,
      },
    },
    settings: {
      react: {
        version: "detect",
      },
    },
    rules: {
      ...react.rules,
      "react/react-in-jsx-scope": "off",
    },
  },

  // 4. Node/CJS config for electron and config files
  {
    files: ["electron/**/*.js", "*.config.js"],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
    rules: {
      "@typescript-eslint/no-require-imports": "off",
      "@typescript-eslint/no-var-requires": "off"
    },
  },
];
