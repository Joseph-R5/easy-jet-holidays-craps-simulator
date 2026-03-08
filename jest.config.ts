import type { Config } from "jest";

const config: Config = {
  projects: [
    {
      displayName: "backend",
      preset: "ts-jest",
      testEnvironment: "node",
      roots: ["<rootDir>/tests/api", "<rootDir>/tests/lib"],
      moduleNameMapper: {
        "^@/(.*)$": "<rootDir>/src/$1",
      },
      clearMocks: true,
    },
    {
      displayName: "frontend",
      preset: "ts-jest",
      testEnvironment: "jsdom",
      roots: ["<rootDir>/tests/components"],
      moduleNameMapper: {
        "^@/(.*)$": "<rootDir>/src/$1",
      },
      setupFilesAfterEnv: ["<rootDir>/tests/setupTests.ts"],
      clearMocks: true,
    },
  ],
};

export default config;
