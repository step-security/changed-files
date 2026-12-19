module.exports = {
  clearMocks: true,
  moduleFileExtensions: ['js', 'ts'],
  testMatch: ['**/*.test.ts'],
  transformIgnorePatterns: ['/node_modules/(?!@mattbusel/throng-review/)'],
  transform: {
    '^.+\\.mjs$': '<rootDir>/jest/esm.cjs',
    '^.+\\.ts$': 'ts-jest'
  },
  verbose: true,
  testTimeout: 10000,
  setupFiles: [
    "<rootDir>/jest/setupEnv.cjs"
  ]
};
