/** @type {import('jest').Config} */
module.exports = {
  projects: [
    {
      displayName: "unit",
      preset: "ts-jest",
      testEnvironment: "node",
      roots: ["<rootDir>/src"],
      testMatch: ["**/__tests__/**/*.test.ts"],
      testPathIgnorePatterns: ["/node_modules/"],
      moduleNameMapper: {
        "^@/(.*)$": "<rootDir>/src/$1",
      },
    },
    {
      displayName: "components",
      preset: "jest-expo",
      testEnvironment: "jsdom",
      roots: ["<rootDir>/src"],
      testMatch: ["**/__tests__/**/*.test.tsx"],
      testPathIgnorePatterns: ["/node_modules/"],
      moduleNameMapper: {
        "^@/(.*)$": "<rootDir>/src/$1",
      },
      transformIgnorePatterns: [
        "node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|react-native-reanimated|nativewind)",
      ],
      setupFiles: ["<rootDir>/src/__mocks__/setup.ts"],
    },
  ],
};
