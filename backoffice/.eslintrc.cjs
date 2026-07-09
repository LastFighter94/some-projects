/* eslint-env node */
require('@rushstack/eslint-patch/modern-module-resolution');

module.exports = {
  root: true,
  extends: [
    'plugin:vue/vue3-essential',
    '@vue/airbnb',
    'eslint:recommended',
    '@vue/eslint-config-typescript',
    'plugin:storybook/recommended',
  ],
  overrides: [
    {
      files: [
        '**/__tests__/*.{cy,spec}.{js,ts,jsx,tsx}',
        'cypress/e2e/**/*.{cy,spec}.{js,ts,jsx,tsx}',
        'cypress/support/**/*.{js,ts,jsx,tsx}',
        'src/**/component.spec.ts',
      ],
      extends: [
        'plugin:cypress/recommended',
      ],
    },
  ],
  parserOptions: {
    ecmaVersion: 'latest',
  },
  rules: {
    'vue/multi-word-component-names': 'off',
    'vuejs-accessibility/click-events-have-key-events': 'off',
    'vue/max-len': 'off',
    'import/extensions': 'off',
    'import/no-unresolved': 'off',
    'import/prefer-default-export': 'off',
    'no-shadow': 'off',
    'no-use-before-define': 'off',
    'class-methods-use-this': 'off',
    'vuejs-accessibility/label-has-for': 'off',
    'no-param-reassign': 'off',
    'vuejs-accessibility/form-control-has-label': 'off',
    'no-void': 'off',
    'max-len': 'off',
    'import/no-extraneous-dependencies': 'off',
    'vue/attribute-hyphenation': ['error'],
    'object-curly-newline': ['off'],
    'linebreak-style': 'off',
    'arrow-body-style': 'off',
  },
};
