import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import { LanguageSwitcher } from "../LanguageSwitcher";

const mockChangeLanguage = jest.fn();
let mockLanguage = "pt";

jest.mock("@/context/language", () => ({
  useLanguageContext: () => ({
    language: mockLanguage,
    changeLanguage: mockChangeLanguage,
  }),
}));

beforeEach(() => {
  jest.clearAllMocks();
  mockLanguage = "pt";
});

describe("LanguageSwitcher", () => {
  it("should show Brazilian flag when language is pt", () => {
    render(<LanguageSwitcher />);
    expect(screen.getByText("🇧🇷")).toBeTruthy();
  });

  it("should show US flag when language is en", () => {
    mockLanguage = "en";
    render(<LanguageSwitcher />);
    expect(screen.getByText("🇺🇸")).toBeTruthy();
  });

  it("should toggle from pt to en on press", () => {
    render(<LanguageSwitcher />);
    fireEvent.press(screen.getByText("🇧🇷"));
    expect(mockChangeLanguage).toHaveBeenCalledWith("en");
  });

  it("should toggle from en to pt on press", () => {
    mockLanguage = "en";
    render(<LanguageSwitcher />);
    fireEvent.press(screen.getByText("🇺🇸"));
    expect(mockChangeLanguage).toHaveBeenCalledWith("pt");
  });
});