import prettier from 'eslint-config-prettier';
import path from 'node:path';
import js from '@eslint/js';
import svelte from 'eslint-plugin-svelte';
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';

const gitignorePath = path.resolve(import.meta.dirname, '.gitignore');

const kebab = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const routeGroup = /^\([a-z]+\)$/;
const routeParam = /^\[{1,2}(?:\.\.\.)?[a-z][a-zA-Z0-9]*(?:=[a-z][a-zA-Z0-9]*)?\]{1,2}$/;
const routeFile = /^\+(?:page|layout|error)\.(?:svelte|ts)$/;
const testFile = /\.(?:spec|test)\.ts$/;
const componentFile = /^[A-Z][A-Za-z0-9]*\.svelte$/;
const moduleFiles = new Set(['index.ts', 'remote.ts', 'store.svelte.ts', 'types.ts', 'helpers.ts']);

/** @param {string} file */
function namingProblem(file) {
  const parts = path.relative(import.meta.dirname, file).split(path.sep);
  if (parts[0] !== 'src') {
    return null;
  }
  if (testFile.test(parts.at(-1) ?? '')) {
    return 'tests go in tests/, never in src/';
  }

  if (parts[1] === 'routes') {
    for (const dir of parts.slice(2, -1)) {
      if (!kebab.test(dir) && !routeGroup.test(dir) && !routeParam.test(dir)) {
        return `route folder "${dir}": kebab-case, (group) or [camelCaseParam]`;
      }
    }
    const name = parts.at(-1) ?? '';
    return routeFile.test(name) ? null : `route file "${name}": only +page, +layout, +error files`;
  }

  if (parts[1] === 'lib' && parts[2] === 'client' && parts[3] === 'modules') {
    const [moduleName, ...rest] = parts.slice(4);
    if (rest.length === 0) {
      return 'code goes inside a module folder';
    }
    if (!kebab.test(moduleName)) {
      return `module folder "${moduleName}": kebab-case`;
    }
    const [first, second] = rest;
    if (rest.length === 1) {
      return moduleFiles.has(first)
        ? null
        : `module file "${first}": only ${[...moduleFiles].join(', ')}`;
    }
    if (first === 'ui' && rest.length === 2) {
      return second === 'index.ts' || componentFile.test(second)
        ? null
        : `ui file "${second}": PascalCase.svelte or index.ts`;
    }
    return `"${rest.join('/')}": a module holds only its files and ui/`;
  }

  if (parts[1] === 'lib') {
    return 'code goes in src/lib/client/modules/<module>/';
  }
  return null;
}

/** @type {import('eslint').Rule.RuleModule} */
const naming = {
  meta: { type: 'problem', schema: [] },
  create(context) {
    return {
      Program(node) {
        const problem = namingProblem(context.filename);
        if (problem) {
          context.report({ node, message: problem });
        }
      }
    };
  }
};

/** @type {import('eslint').ESLint.Plugin} */
const studio = { rules: { naming } };

const svelte5Only = [
  { name: 'svelte/store', message: 'Svelte 5 only: runes ($state) in store.svelte.ts' },
  { name: '$app/stores', message: 'Svelte 5 only: use $app/state' },
  {
    name: 'svelte',
    importNames: ['createEventDispatcher'],
    message: 'Svelte 5 only: use callback props'
  }
];

const noRelativeIntoModules = {
  group: ['**/lib/client/modules/**'],
  message: 'Import a module only as #modules/<module>'
};

const noOtherModules = {
  regex: '^#modules/',
  message: 'Modules are independent: compose them in routes'
};

/** @param {string} escape */
const leavesModule = (escape) => ({
  group: [escape],
  message: 'Relative imports must stay inside this module'
});

const imageExtensions = 'svg|png|jpe?g|gif|webp|avif|ico|bmp';
const assetsOnly = 'Images live in src/lib/assets: import them from #assets/…';

const imagesFromAssets = {
  regex: `^(?!#assets/).+\\.(?:${imageExtensions})(?:\\?.*)?$`,
  message: assetsOnly
};

const imageLiteral = new RegExp(`\\.(?:${imageExtensions})$`, 'i');

const noEffect = '$effect is banned: use $derived, event handlers, afterNavigate or onMount';

/**
 * @param {object[]} patterns
 * @returns {import('eslint').Linter.RulesRecord}
 */
const restrictImports = (patterns) => ({
  'no-restricted-imports': [
    'error',
    { paths: svelte5Only, patterns: [imagesFromAssets, ...patterns] }
  ]
});

export default defineConfig(
  includeIgnoreFile(gitignorePath),
  { ignores: ['src/generated/**', 'static/mockServiceWorker.js'] },
  js.configs.recommended,
  ts.configs.recommendedTypeChecked,
  svelte.configs.recommended,
  prettier,
  svelte.configs.prettier,
  {
    languageOptions: {
      parserOptions: { projectService: true },
      globals: { ...globals.browser, ...globals.node }
    },
    rules: {
      'no-undef': 'off',
      curly: ['error', 'all']
    }
  },
  {
    files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        extraFileExtensions: ['.svelte'],
        parser: ts.parser
      }
    }
  },
  {
    files: ['src/**/*.{ts,svelte}'],
    plugins: { studio },
    rules: {
      'studio/naming': 'error',
      'svelte/valid-compile': 'error',
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/naming-convention': [
        'error',
        { selector: 'typeAlias', format: ['PascalCase'], suffix: ['Type', 'Props', 'Store'] }
      ],
      'svelte/no-restricted-html-elements': ['error', { elements: ['svg'], message: assetsOnly }],
      'no-restricted-syntax': [
        'error',
        { selector: 'Literal[value=/<svg/i]', message: assetsOnly },
        { selector: 'TemplateElement[value.raw=/<svg/i]', message: assetsOnly },
        {
          selector: `Literal[value=${imageLiteral}]:not(ImportDeclaration > Literal)`,
          message: assetsOnly
        },
        { selector: `SvelteLiteral[value=${imageLiteral}]`, message: assetsOnly },
        { selector: "CallExpression[callee.name='$effect']", message: noEffect },
        { selector: "CallExpression[callee.object.name='$effect']", message: noEffect }
      ],
      ...restrictImports([noRelativeIntoModules])
    }
  },
  {
    files: ['src/lib/client/modules/*/*.{ts,svelte}'],
    rules: restrictImports([noOtherModules, leavesModule('../**')])
  },
  {
    files: ['src/lib/client/modules/*/*/**/*.{ts,svelte}'],
    rules: restrictImports([noOtherModules, leavesModule('../../**')])
  }
);
