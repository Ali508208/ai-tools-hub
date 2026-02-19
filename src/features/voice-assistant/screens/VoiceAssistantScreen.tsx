// ─────────────────────────────────────────────────────────────────
// VoiceAssistantScreen — Voice AI UI with animations
// ─────────────────────────────────────────────────────────────────
import React, { useCallback } from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

import { useTheme } from "../../../core/theme/ThemeProvider";
import { useLanguage } from "../../../core/localization/LanguageProvider";
import { useAppStore } from "../../../store/useAppStore";
import { Strings } from "../../../core/constants/strings";
import {
  VOICE_RESPONSES,
  VOICE_TRANSCRIPTS,
} from "../../../core/constants/dummyData";
import { AppCard, AppText, AnimatedMicButton } from "../../../core/components";
import { delay, pickRandom } from "../../../core/utils/helpers";
import { WaveAnimation } from "../components/WaveAnimation";

const VoiceAssistantScreen: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const navigation = useNavigation();
  const styles = makeStyles(theme);

  const isListening = useAppStore((s) => s.isListening);
  const isVoiceProcessing = useAppStore((s) => s.isVoiceProcessing);
  const voiceTranscript = useAppStore((s) => s.voiceTranscript);
  const voiceResponse = useAppStore((s) => s.voiceResponse);
  const setIsListening = useAppStore((s) => s.setIsListening);
  const setIsVoiceProcessing = useAppStore((s) => s.setIsVoiceProcessing);
  const setVoiceTranscript = useAppStore((s) => s.setVoiceTranscript);
  const setVoiceResponse = useAppStore((s) => s.setVoiceResponse);
  const clearVoice = useAppStore((s) => s.clearVoice);

  const handleMicPress = useCallback(async () => {
    if (isListening) {
      // Stop listening → process
      setIsListening(false);

      // Pick a fake transcript
      const fakeTranscript = pickRandom(VOICE_TRANSCRIPTS);
      setVoiceTranscript(fakeTranscript);

      // Fake processing
      setIsVoiceProcessing(true);
      await delay(1400 + Math.random() * 600);

      const fakeResponse = pickRandom(VOICE_RESPONSES);
      setVoiceResponse(fakeResponse);
      setIsVoiceProcessing(false);
    } else {
      // Start listening
      clearVoice();
      setVoiceResponse("");
      setVoiceTranscript("");
      setIsListening(true);

      // Auto-stop after 3 seconds (simulate voice timeout)
      await delay(3000);
      if (useAppStore.getState().isListening) {
        handleMicPress();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isListening]);

  const statusText = isListening
    ? t(Strings.voiceListening)
    : isVoiceProcessing
      ? t(Strings.voiceProcessing)
      : t(Strings.voiceTapToStart);

  const statusColor = isListening
    ? theme.colors.error
    : isVoiceProcessing
      ? theme.colors.warning
      : theme.colors.textSecondary;

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <StatusBar
        barStyle={theme.mode === "dark" ? "light-content" : "dark-content"}
        backgroundColor={theme.colors.surface}
      />

      {/* ── Header ────────────────────────────────────── */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
          activeOpacity={0.7}
        >
          <AppText variant="headlineMedium" color={theme.colors.primary}>
            ‹
          </AppText>
        </TouchableOpacity>
        <AppText variant="titleLarge" weight="bold" color={theme.colors.text}>
          {t(Strings.voiceTitle)}
        </AppText>
        <TouchableOpacity
          onPress={clearVoice}
          activeOpacity={0.7}
          style={styles.clearBtn}
        >
          <AppText
            variant="labelLarge"
            color={theme.colors.textSecondary}
            weight="medium"
          >
            {t(Strings.voiceClear)}
          </AppText>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Main Mic Area ─────────────────────────────── */}
        <View style={styles.micArea}>
          {/* Wave animation */}
          <WaveAnimation
            isActive={isListening}
            color={isListening ? theme.colors.error : theme.colors.primary}
          />

          {/* Mic button */}
          <AnimatedMicButton
            isListening={isListening}
            onPress={handleMicPress}
            size={88}
            style={styles.micButton}
          />

          {/* Status label */}
          <AppText
            variant="bodyMedium"
            weight={isListening ? "semibold" : "regular"}
            color={statusColor}
            align="center"
            style={styles.statusText}
          >
            {statusText}
          </AppText>

          <AppText
            variant="labelSmall"
            color={theme.colors.textDisabled}
            align="center"
          >
            {t(Strings.voiceHint)}
          </AppText>
        </View>

        {/* ── Transcript ─────────────────────────────────── */}
        {voiceTranscript ? (
          <AppCard style={styles.transcriptCard}>
            <View style={styles.labelRow}>
              <AppText
                variant="labelMedium"
                weight="semibold"
                color={theme.colors.textSecondary}
              >
                🎤 {t(Strings.voiceYouSaid)}
              </AppText>
            </View>
            <AppText
              variant="bodyLarge"
              color={theme.colors.text}
              weight="medium"
            >
              "{voiceTranscript}"
            </AppText>
          </AppCard>
        ) : null}

        {/* ── AI Response ─────────────────────────────────── */}
        {isVoiceProcessing ? (
          <AppCard style={styles.responseCard}>
            <View style={styles.labelRow}>
              <AppText
                variant="labelMedium"
                weight="semibold"
                color={theme.colors.textSecondary}
              >
                🤖 {t(Strings.voiceAiResponse)}
              </AppText>
            </View>
            <View style={styles.processingRow}>
              <View
                style={[styles.dot, { backgroundColor: theme.colors.primary }]}
              />
              <View
                style={[
                  styles.dot,
                  { backgroundColor: theme.colors.primary, opacity: 0.6 },
                ]}
              />
              <View
                style={[
                  styles.dot,
                  { backgroundColor: theme.colors.primary, opacity: 0.3 },
                ]}
              />
              <AppText variant="bodyMedium" color={theme.colors.textSecondary}>
                {t(Strings.voiceProcessing)}
              </AppText>
            </View>
          </AppCard>
        ) : voiceResponse ? (
          <AppCard style={styles.responseCard}>
            <View style={styles.labelRow}>
              <AppText
                variant="labelMedium"
                weight="semibold"
                color={theme.colors.textSecondary}
              >
                🤖 {t(Strings.voiceAiResponse)}
              </AppText>
            </View>
            <AppText
              variant="bodyLarge"
              color={theme.colors.text}
              style={styles.responseText}
            >
              {voiceResponse}
            </AppText>
          </AppCard>
        ) : null}

        <View style={styles.bottomPad} />
      </ScrollView>
    </SafeAreaView>
  );
};

const makeStyles = (theme: ReturnType<typeof useTheme>["theme"]) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      backgroundColor: theme.colors.surface,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
      minHeight: 56,
    },
    backBtn: {
      width: 40,
      height: 40,
      alignItems: "center",
      justifyContent: "center",
    },
    clearBtn: {
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
    },
    scroll: { flex: 1 },
    content: {
      padding: theme.spacing.md,
      gap: theme.spacing.md,
    },
    micArea: {
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: theme.spacing.xl,
      gap: theme.spacing.md,
    },
    micButton: {
      marginVertical: theme.spacing.md,
    },
    statusText: {
      letterSpacing: 0.3,
    },
    transcriptCard: {
      gap: theme.spacing.sm,
      borderLeftWidth: 3,
      borderLeftColor: theme.colors.primary,
    },
    responseCard: {
      gap: theme.spacing.sm,
      borderLeftWidth: 3,
      borderLeftColor: theme.colors.success,
    },
    labelRow: {
      flexDirection: "row",
      alignItems: "center",
    },
    responseText: {
      lineHeight: 26,
    },
    processingRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: 4,
    },
    bottomPad: {
      height: theme.spacing.xl,
    },
  });

export default VoiceAssistantScreen;
