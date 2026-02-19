// ─────────────────────────────────────────────────────────────────
// AppNavigator — Root Stack + Bottom Tabs navigation
// ─────────────────────────────────────────────────────────────────
import React from "react";
import { StyleSheet, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { useTheme } from "../core/theme/ThemeProvider";
import { useLanguage } from "../core/localization/LanguageProvider";
import { Strings } from "../core/constants/strings";
import { AppText } from "../core/components";

import DashboardScreen from "../features/dashboard/screens/DashboardScreen";
import ChatScreen from "../features/chat/screens/ChatScreen";
import ImageGeneratorScreen from "../features/image-generator/screens/ImageGeneratorScreen";
import SummarizerScreen from "../features/summarizer/screens/SummarizerScreen";
import VoiceAssistantScreen from "../features/voice-assistant/screens/VoiceAssistantScreen";
import AnalyticsScreen from "../features/analytics/screens/AnalyticsScreen";
import ProfileScreen from "../features/profile/screens/ProfileScreen";

import type { MainTabParamList, RootStackParamList } from "../core/types";

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

// ── Tab bar icon component ────────────────────────────────────────
interface TabIconProps {
  emoji: string;
  focused: boolean;
  label: string;
}

const TabIcon: React.FC<TabIconProps> = ({ emoji, focused, label }) => {
  const { theme } = useTheme();
  return (
    <View style={styles.tabIconContainer}>
      <AppText
        variant="titleLarge"
        style={[
          styles.tabEmoji,
          focused && { opacity: 1 },
          !focused && { opacity: 0.5 },
        ]}
      >
        {emoji}
      </AppText>
      <AppText
        variant="labelSmall"
        weight={focused ? "semibold" : "regular"}
        color={focused ? theme.colors.primary : theme.colors.textSecondary}
        style={styles.tabLabel}
      >
        {label}
      </AppText>
    </View>
  );
};

// ── Main Tab Navigator ────────────────────────────────────────────
const MainTabs: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: theme.colors.tabBar,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,
          height: 70,
          paddingBottom: 8,
        },
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              emoji="🏠"
              focused={focused}
              label={t(Strings.tabDashboard)}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Analytics"
        component={AnalyticsScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              emoji="📊"
              focused={focused}
              label={t(Strings.tabAnalytics)}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              emoji="👤"
              focused={focused}
              label={t(Strings.tabProfile)}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// ── Root Stack Navigator ──────────────────────────────────────────
const AppNavigator: React.FC = () => {
  const { theme } = useTheme();

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.colors.background },
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="Chat" component={ChatScreen} />
        <Stack.Screen name="ImageGenerator" component={ImageGeneratorScreen} />
        <Stack.Screen name="Summarizer" component={SummarizerScreen} />
        <Stack.Screen name="VoiceAssistant" component={VoiceAssistantScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabIconContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 8,
    gap: 2,
  },
  tabEmoji: {
    fontSize: 22,
  },
  tabLabel: {
    fontSize: 10,
  },
});

export default AppNavigator;
