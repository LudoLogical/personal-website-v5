import { defineConfig } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import jsdoc from "eslint-plugin-jsdoc";

// Works like `import/consistent-type-specifier-style` but
// allows inline `type` specifiers iff they are mixed with values
const TYPE_SPECIFIER_RESTRICTIONS = [
  {
    selector:
      'ImportDeclaration[importKind="value"]:has(ImportSpecifier[importKind="type"]):not(:has(ImportSpecifier[importKind="value"], ImportDefaultSpecifier, ImportNamespaceSpecifier))',
    message: "Use `import type { ... }` when every imported name is a type.",
  },
  {
    selector:
      'ExportNamedDeclaration[exportKind="value"]:has(ExportSpecifier[exportKind="type"]):not(:has(ExportSpecifier[exportKind="value"]))',
    message: "Use `export type { ... }` when every exported name is a type.",
  },
];

// Flags no-break spaces, non-breaking hyphens, and word joiners in strings
// (JSX text is exempt, so `&nbsp;` is allowed there)
const GLUE_CHARACTER_MESSAGE =
  "Write a no-break space as `&nbsp;` in JSX or `NO_BREAK_SPACE` (from `@/utils/typography`) in strings, and glue hyphenated words with `<HyphenSafe>`; never use U+2011 or U+2060 (see AGENTS.md -> Text wrapping).";
const GLUE_CHARACTER_RESTRICTIONS = [
  {
    selector: "Literal[value=/[\\u00A0\\u2011\\u2060]/]",
    message: GLUE_CHARACTER_MESSAGE,
  },
  {
    selector: "TemplateElement[value.cooked=/[\\u00A0\\u2011\\u2060]/]",
    message: GLUE_CHARACTER_MESSAGE,
  },
];

// Flags wrapping utilities in the classes of elements written in content
const WRAPPING_CLASS_MESSAGE =
  "Leave `whitespace-nowrap`, `text-balance`, and `text-pretty` to components and the base styles, not content (see AGENTS.md -> Text wrapping).";
const WRAPPING_CLASS_RESTRICTIONS = [
  {
    selector:
      'JSXAttribute[name.name="className"] Literal[value=/\\b(whitespace-nowrap|text-balance|text-pretty)\\b/]',
    message: WRAPPING_CLASS_MESSAGE,
  },
  {
    selector:
      'JSXAttribute[name.name="className"] TemplateElement[value.raw=/\\b(whitespace-nowrap|text-balance|text-pretty)\\b/]',
    message: WRAPPING_CLASS_MESSAGE,
  },
];

// Matches curly quotes, en and em dashes, and single-character ellipses
const LITERAL_TYPOGRAPHY = /[\u2013-\u2015\u2018-\u201F\u2026]/gu;

// Flags literal typographic characters anywhere in a file, comments included;
// reads the raw text so that entities and escapes, which are fine, don't match
const noLiteralTypography = {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      literal:
        "Don't type `{{character}}` ({{codePoint}}) literally. Write an entity in JSX (e.g., `&ldquo;`), an escape in strings (e.g., `\\u201C`), or plain ASCII in comments.",
    },
  },
  create: ({ sourceCode, report }) => ({
    Program: () => {
      for (const { 0: character, index } of sourceCode.text.matchAll(
        LITERAL_TYPOGRAPHY,
      )) {
        report({
          loc: {
            start: sourceCode.getLocFromIndex(index),
            end: sourceCode.getLocFromIndex(index + 1),
          },
          messageId: "literal",
          data: {
            character,
            codePoint: `U+${character.codePointAt(0).toString(16).toUpperCase()}`,
          },
        });
      }
    },
  }),
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    plugins: { jsdoc },
    // Flag `@link`s to names not in scope; count the rest as uses
    rules: { "jsdoc/no-undefined-types": "warn" },
  },
  {
    // Enforce preferred import order (see AGENTS.md -> Conventions -> Imports)
    // Usable because `eslint-config-next` includes `eslint-plugin-import`
    rules: {
      "import/order": [
        "warn",
        {
          groups: [["builtin", "external"], "internal", ["parent", "sibling"]],
          pathGroups: [
            { pattern: "@/**", group: "internal" },
            { pattern: "./*.module.css", group: "sibling", position: "after" },
          ],
          "newlines-between": "never",
          alphabetize: { order: "asc", caseInsensitive: true },
          named: { enabled: true, types: "types-last" },
        },
      ],
      "no-restricted-syntax": [
        "warn",
        ...TYPE_SPECIFIER_RESTRICTIONS,
        ...GLUE_CHARACTER_RESTRICTIONS,
      ],
    },
  },
  {
    // Keep wrapping decisions out of content (see AGENTS.md -> Text wrapping);
    // repeats the other restrictions b/c a scoped rule replaces their options
    files: ["src/app/**/content.tsx", "src/components/**/content.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": [
        "warn",
        ...TYPE_SPECIFIER_RESTRICTIONS,
        ...GLUE_CHARACTER_RESTRICTIONS,
        ...WRAPPING_CLASS_RESTRICTIONS,
      ],
    },
  },
  {
    // Allow omitting keys from an object by destructuring the rest of it
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { ignoreRestSiblings: true },
      ],
    },
  },
  {
    // Route every `twMerge()` through the one that knows the custom utilities
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "tailwind-merge",
              importNames: ["twMerge"],
              message:
                "Import `twMerge` from `@/lib/twMerge`, which recognizes this project's custom utilities.",
            },
          ],
        },
      ],
    },
  },
  {
    plugins: {
      local: { rules: { "no-literal-typography": noLiteralTypography } },
    },
    rules: { "local/no-literal-typography": "error" },
  },
  prettier, // disables ESLint rules that conflict w/ Prettier
]);

export default eslintConfig;
