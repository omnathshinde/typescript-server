import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import prettierConfig from "eslint-config-prettier";
import pluginPrettier from "eslint-plugin-prettier";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
	{
		ignores: ["dist", "node_modules"],
	},
	{
		files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
		plugins: {
			js,
			prettier: pluginPrettier,
			"simple-import-sort": simpleImportSort,
		},
		extends: [js.configs.recommended, tseslint.configs.recommended],
		languageOptions: {
			globals: globals.node,
		},
		rules: {
			"prettier/prettier": "error",
			// Import Sorting Rules
			"simple-import-sort/imports": [
				"error",
				{
					groups: [
						["^node:"],
						["^@?\\w"],
						["^#"],
						["^\\u0000"],
						["^\\.\\.(?!/?$)", "^\\.\\./?$"],
						["^\\./(?=.*/)(?!/?$)", "^\\.(?!/?$)", "^\\./?$"],
					],
				},
			],
			"simple-import-sort/exports": "error",
			"no-restricted-imports": [
				"error",
				{
					patterns: [
						{
							group: ["../*"],
							message: "❌ Avoid relative imports — use aliases instead.",
						},
					],
				},
			],
			// Typescript-Specific Rules
			"no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
			"@typescript-eslint/no-unused-vars": [
				"warn",
				{
					argsIgnorePattern: "^_",
					varsIgnorePattern: "^_",
				},
			],
		},
	},
	prettierConfig,
]);
