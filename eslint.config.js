import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['.angular/**', 'dist/**', 'node_modules/**', 'coverage/**'] },
  {
    files: ['src/**/*.ts'],
    extends: [tseslint.configs.recommended],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
);
