// ─────────────────────────────────────────────────────────────────
// LanguageProvider — i18n via Context API
// ─────────────────────────────────────────────────────────────────
import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { LanguageCode } from "../types";
import { translations } from "./translations";

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguageState] = useState<LanguageCode>("en");

  const setLanguage = useCallback((lang: LanguageCode) => {
    setLanguageState(lang);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === "en" ? "es" : "en"));
  }, []);

  /**
   * Translate a key to the current language string.
   * Falls back to English if the key is missing in the selected language.
   * Returns the key itself as a last resort (for easy debugging).
   */
  const t = useCallback(
    (key: string): string => {
      const currentMap = translations[language];
      const englishMap = translations.en;
      return currentMap[key] ?? englishMap[key] ?? key;
    },
    [language],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({ language, setLanguage, t, toggleLanguage }),
    [language, setLanguage, t, toggleLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

/**
 * useLanguage — access translations anywhere in the app
 * @example const { t, language, toggleLanguage } = useLanguage();
 *          <Text>{t(Strings.dashboardTitle)}</Text>
 */
export const useLanguage = (): LanguageContextValue => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

export default LanguageProvider;
