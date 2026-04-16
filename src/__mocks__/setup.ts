jest.mock("nativewind", () => ({
  styled: (component: unknown) => component,
}));

jest.mock("nativewind/jsx-runtime", () => ({
  ...jest.requireActual("react/jsx-runtime"),
}));
