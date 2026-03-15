module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/src"],
  testMatch: ["**/__tests__/**/*.test.ts"],
  clearMocks: true,
  collectCoverageFrom: [
    "src/**/*.ts",
    "!src/**/*.d.ts",
    "!src/server.ts",
    "!src/docs/**",
    "!src/**/__tests__/**"
  ],
  setupFilesAfterEnv: ["<rootDir>/src/__tests__/setup.ts"]
};
