// ─────────────────────────────────────────────────────────────────
// App.tsx — Root application component
// Wraps the app in ThemeProvider + LanguageProvider
// Then mounts the AppNavigator
// ─────────────────────────────────────────────────────────────────
import React from "react";
import { ThemeProvider } from "./src/core/theme/ThemeProvider";
import { LanguageProvider } from "./src/core/localization/LanguageProvider";
import AppNavigator from "./src/navigation/AppNavigator";

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppNavigator />
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
