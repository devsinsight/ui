import type { Config } from 'jest';
const config: Config = {
  preset: 'jest-preset-angular',
  testMatch: ['**/*.spec.ts'],
  testEnvironment: 'jest-fixed-jsdom',
  transform: {
    '^.+\\.(ts|mjs|js|html)$': [
      'jest-preset-angular',
      {
        tsconfig: '<rootDir>/tsconfig.spec.json',
        stringifyContentPathRegex: '\\.(html|svg)$'
      }
    ],
  },
  moduleFileExtensions: ['ts', 'html', 'js', 'json', 'mjs'],
  transformIgnorePatterns: [
    'node_modules/(?!.*\\.mjs$|@angular|@firebase|firebase|@ngrx)'
  ],
  moduleNameMapper: {
    '\\.(css|scss)$': 'identity-obj-proxy',
  },
  restoreMocks: true,
  clearMocks: true,
  resetMocks: true,
};

export default config;
