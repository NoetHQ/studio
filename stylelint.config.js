const tokenOnly = 'Use a theme token: var(--…) from src/app.css';
const noAutoOrAll = ['/(^|\\s)auto(\\s|$)/', '/(^|\\s)all(\\s|$)/'];
const exceptOverflow = '/^(?!overflow)/';

/** @type {import('stylelint').Config} */
export default {
  plugins: ['stylelint-declaration-strict-value'],
  overrides: [
    {
      files: ['**/*.svelte'],
      customSyntax: 'postcss-html',
      rules: {
        'declaration-property-value-disallowed-list': [
          { '/^--/': ['/\\d/', '/#/', '/rgba?\\(/'], [exceptOverflow]: noAutoOrAll },
          { message: 'No auto/all values; tokens live in src/app.css, not in components' }
        ]
      }
    }
  ],
  rules: {
    'declaration-property-value-disallowed-list': [
      { [exceptOverflow]: noAutoOrAll },
      { message: 'No auto/all values' }
    ],
    'scale-unlimited/declaration-strict-value': [
      [
        '/color$/',
        'background',
        'fill',
        'stroke',
        'filter',
        'box-shadow',
        'font-family',
        'font-size',
        'font-weight',
        'letter-spacing',
        'line-height',
        'gap',
        '/^margin/',
        '/^padding/',
        '/radius$/',
        '/^border/',
        'width',
        'max-width',
        'height',
        'flex',
        'flex-basis',
        'animation-duration'
      ],
      {
        ignoreValues: ['0', 'none', 'inherit', 'transparent', 'currentColor', '100%', '100dvh'],
        message: tokenOnly
      }
    ]
  }
};
