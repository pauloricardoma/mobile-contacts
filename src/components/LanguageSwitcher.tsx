import { useLanguageContext } from "@/context/language";
import { Pressable, Text } from "react-native";

const FLAGS: Record<string, string> = {
  pt: "🇧🇷",
  en: "🇺🇸",
};

export function LanguageSwitcher() {
  const { language, changeLanguage } = useLanguageContext();

  const handleToggle = () => {
    changeLanguage(language === "pt" ? "en" : "pt");
  };

  return (
    <Pressable
      className="w-10 h-10 rounded-full border border-outline-300 bg-background-0 items-center justify-center"
      onPress={handleToggle}
    >
      <Text className="text-[22px]">{FLAGS[language]}</Text>
    </Pressable>
  );
}