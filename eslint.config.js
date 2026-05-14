import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import prettierConfig from "eslint-config-prettier";
import pluginImport from "eslint-plugin-import";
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
			import: pluginImport,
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
			"simple-import-sort/imports": "error",
			"simple-import-sort/exports": "error",
			// Import Rules
			"import/first": "error",
			"import/newline-after-import": "error",
			"import/no-duplicates": "error",
			// Custom Rules
			"import/no-relative-parent-imports": "error",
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
		},
	},
	prettierConfig,
]);
