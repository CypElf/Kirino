import { defineConfig } from "eslint/config"
import js from "@eslint/js"
import stylistic from "@stylistic/eslint-plugin"
import globals from "globals"
import tseslint from "typescript-eslint"

export default defineConfig([{
    files: ["**/*.ts"],

    extends: [js.configs.recommended, tseslint.configs.recommended],

    plugins: {
        "@stylistic": stylistic
    },

    languageOptions: {
        globals: {
            ...globals.node
        },

        ecmaVersion: "latest",
        sourceType: "module"
    },

    rules: {
        "@typescript-eslint/ban-ts-comment": "off",

        "@typescript-eslint/consistent-type-imports": ["error", {
            fixStyle: "inline-type-imports"
        }],

        "@typescript-eslint/no-import-type-side-effects": "error",

        "no-undef": "off",

        curly: ["error", "multi-line"],

        "max-nested-callbacks": ["error", {
            max: 4
        }],

        "no-empty-function": "error",
        "no-lonely-if": "error",

        "no-shadow": ["error", {
            allow: ["err", "resolve", "reject", "option"]
        }],

        "no-var": "error",
        "prefer-const": "error",
        yoda: "error",

        "@stylistic/brace-style": ["error", "stroustrup", {
            allowSingleLine: true
        }],

        "@stylistic/comma-dangle": "error",
        "@stylistic/comma-spacing": "error",
        "@stylistic/comma-style": "error",
        "@stylistic/dot-location": ["error", "property"],
        "@stylistic/indent": ["error", 4],
        "@stylistic/keyword-spacing": "error",

        "@stylistic/max-statements-per-line": ["error", {
            max: 1
        }],

        "@stylistic/no-floating-decimal": "error",
        "@stylistic/no-multi-spaces": "error",

        "@stylistic/no-multiple-empty-lines": ["error", {
            max: 2,
            maxEOF: 0,
            maxBOF: 0
        }],

        "@stylistic/no-trailing-spaces": "error",
        "@stylistic/object-curly-spacing": ["error", "always"],
        "@stylistic/quotes": ["error", "double"],
        "@stylistic/semi": ["error", "never"],
        "@stylistic/space-before-blocks": "error",

        "@stylistic/space-before-function-paren": ["error", {
            anonymous: "never",
            named: "never",
            asyncArrow: "always"
        }],

        "@stylistic/space-in-parens": "error",
        "@stylistic/space-infix-ops": "error",
        "@stylistic/space-unary-ops": "error",
        "@stylistic/spaced-comment": "error"
    }
}])
