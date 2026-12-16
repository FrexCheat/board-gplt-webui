import antfu from "@antfu/eslint-config";
import tailwind from "eslint-plugin-tailwindcss";

export default antfu(
  {
    vue: true,
    pnpm: true,
    formatters: true,
    typescript: true,
    stylistic: {
      indent: 2,
      quotes: "double",
      semi: true,
    },
    ignores: [
      "dist/**/*",
      "cache/**/*",
      "node_modules/**/*",
      "data/**/*",
      "src/components/ui/**/*",
      "*.html",
    ],
  },
  {
    rules: {
      "curly": ["error", "all"],
      "no-lone-blocks": "off",
      "style/brace-style": ["error", "1tbs"],
      "vue/multi-word-component-names": "off",
      "vue/attributes-order": [
        "warn",
        {
          alphabetical: true,
          sortLineLength: true,
          ignoreVBindObject: false,
        },
      ],
      "vue/max-attributes-per-line": [
        "error",
        {
          singleline: {
            max: 1,
          },
          multiline: {
            max: 1,
          },
        },
      ],
    },
  },
  tailwind.configs.recommended,
  {
    plugins: {
      tailwindcss: tailwind,
    },
    settings: {
      tailwindcss: {
        cssConfigPath: "./src/styles/base.css",
      },
    },
    ignores: [
      "node_modules/**/*",
      "dist/**/*",
      "cache/**/*",
      "data/**/*",
      "src/components/ui/**/*",
      "*.html",
    ],
    rules: {
      "tailwindcss/classnames-order": "error",
      "tailwindcss/enforces-canonical-classname": "warn",
      "tailwindcss/no-unnecessary-arbitrary-value": "warn",
      "tailwindcss/no-custom-classname": "off",
    },
  },
);
