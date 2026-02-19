// ─────────────────────────────────────────────────────────────────
// SummarizerScreen — AI Text Summarizer
// ─────────────────────────────────────────────────────────────────
import React, { useCallback, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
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
import { SAMPLE_TEXT_TO_SUMMARIZE } from "../../../core/constants/dummyData";
import {
  AppButton,
  AppCard,
  AppInput,
  AppText,
} from "../../../core/components";
import {
  delay,
  simulateSummarize,
  wordCount,
} from "../../../core/utils/helpers";

const SummarizerScreen: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const navigation = useNavigation();
  const styles = makeStyles(theme);

  const summaryResult = useAppStore((s) => s.summaryResult);
  const isSummarizing = useAppStore((s) => s.isSummarizing);
  const setSummaryResult = useAppStore((s) => s.setSummaryResult);
  const setIsSummarizing = useAppStore((s) => s.setIsSummarizing);

  const [inputText, setInputText] = useState("");
  const [copiedFeedback, setCopiedFeedback] = useState(false);

  const charCount = inputText.length;
  const words = wordCount(inputText);
  const summaryWords = wordCount(summaryResult);
  const reductionPct =
    summaryResult && words > 0
      ? Math.round((1 - summaryWords / words) * 100)
      : 0;

  const handleSummarize = useCallback(async () => {
    if (!inputText.trim() || isSummarizing) return;

    setIsSummarizing(true);
    await delay(1800 + Math.random() * 800);
    const result = simulateSummarize(inputText);
    setSummaryResult(result);
    setIsSummarizing(false);
  }, [inputText, isSummarizing, setIsSummarizing, setSummaryResult]);

  const handleCopy = useCallback(() => {
    // In a real app: Clipboard.setString(summaryResult);
    setCopiedFeedback(true);
    setTimeout(() => setCopiedFeedback(false), 2000);
  }, [summaryResult]);

  const handleClear = useCallback(() => {
    setInputText("");
    setSummaryResult("");
  }, [setSummaryResult]);

  const handleSampleText = useCallback(() => {
    setInputText(SAMPLE_TEXT_TO_SUMMARIZE);
    setSummaryResult("");
  }, [setSummaryResult]);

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
          {t(Strings.summarizerTitle)}
        </AppText>
        <TouchableOpacity
          onPress={handleClear}
          activeOpacity={0.7}
          style={styles.clearBtn}
        >
          <AppText
            variant="labelLarge"
            color={theme.colors.error}
            weight="medium"
          >
            {t(Strings.summarizerClear)}
          </AppText>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* ── Input Section ──────────────────────────── */}
          <AppCard style={styles.inputCard}>
            <View style={styles.inputHeader}>
              <AppText
                variant="labelLarge"
                weight="semibold"
                color={theme.colors.textSecondary}
              >
                {t(Strings.summarizerInputLabel)}
              </AppText>
              <TouchableOpacity onPress={handleSampleText} activeOpacity={0.7}>
                <AppText
                  variant="labelSmall"
                  weight="medium"
                  color={theme.colors.primary}
                >
                  {t(Strings.summarizerSampleText)}
                </AppText>
              </TouchableOpacity>
            </View>

            <AppInput
              value={inputText}
              onChangeText={setInputText}
              placeholder={t(Strings.summarizerInputPlaceholder)}
              multiline
              numberOfLines={8}
              maxLength={10000}
              inputStyle={styles.textInput}
            />

            {/* Character/word counter */}
            <View style={styles.counterRow}>
              <AppText variant="labelSmall" color={theme.colors.textDisabled}>
                {charCount.toLocaleString()} {t(Strings.summarizerCharacters)}
              </AppText>
              <AppText variant="labelSmall" color={theme.colors.textDisabled}>
                {words.toLocaleString()} {t(Strings.summarizerWords)}
              </AppText>
            </View>
          </AppCard>

          {/* ── Summarize Button ───────────────────────── */}
          <AppButton
            label={
              isSummarizing
                ? t(Strings.summarizerSummarizing)
                : t(Strings.summarizerButton)
            }
            onPress={handleSummarize}
            loading={isSummarizing}
            disabled={!inputText.trim()}
            fullWidth
            size="lg"
          />

          {/* ── Output Section ─────────────────────────── */}
          <AppCard style={styles.outputCard}>
            <View style={styles.outputHeader}>
              <AppText
                variant="labelLarge"
                weight="semibold"
                color={theme.colors.textSecondary}
              >
                {t(Strings.summarizerOutputLabel)}
              </AppText>

              {summaryResult ? (
                <View style={styles.outputActions}>
                  {reductionPct > 0 ? (
                    <View
                      style={[
                        styles.reductionBadge,
                        { backgroundColor: theme.colors.success + "18" },
                      ]}
                    >
                      <AppText
                        variant="labelSmall"
                        weight="bold"
                        color={theme.colors.success}
                      >
                        -{reductionPct}%
                      </AppText>
                    </View>
                  ) : null}

                  <TouchableOpacity
                    onPress={handleCopy}
                    activeOpacity={0.7}
                    style={[
                      styles.copyBtn,
                      { backgroundColor: theme.colors.primary + "15" },
                    ]}
                  >
                    <AppText
                      variant="labelSmall"
                      weight="semibold"
                      color={theme.colors.primary}
                    >
                      {copiedFeedback
                        ? `✓ ${t(Strings.summarizerCopied)}`
                        : `📋 ${t(Strings.summarizerCopy)}`}
                    </AppText>
                  </TouchableOpacity>
                </View>
              ) : null}
            </View>

            {summaryResult ? (
              <>
                <AppText
                  variant="bodyMedium"
                  color={theme.colors.text}
                  style={styles.summaryText}
                >
                  {summaryResult}
                </AppText>
                <View style={styles.statsRow}>
                  <AppText
                    variant="labelSmall"
                    color={theme.colors.textDisabled}
                  >
                    {summaryWords} {t(Strings.summarizerWords)} ·{" "}
                    {wordCount(summaryResult) > 0
                      ? Math.round(summaryResult.length / 5)
                      : 0}{" "}
                    est. tokens
                  </AppText>
                </View>
              </>
            ) : (
              <View style={styles.emptyOutput}>
                <AppText variant="headlineMedium" align="center">
                  📝
                </AppText>
                <AppText
                  variant="bodyMedium"
                  color={theme.colors.textDisabled}
                  align="center"
                >
                  {t(Strings.summarizerEmpty)}
                </AppText>
              </View>
            )}
          </AppCard>

          <View style={styles.bottomPad} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const makeStyles = (theme: ReturnType<typeof useTheme>["theme"]) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    flex: { flex: 1 },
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
    inputCard: {
      gap: theme.spacing.sm,
    },
    inputHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    textInput: {
      minHeight: 140,
      textAlignVertical: "top",
    },
    counterRow: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    outputCard: {
      gap: theme.spacing.sm,
      minHeight: 160,
    },
    outputHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: theme.spacing.xs,
    },
    outputActions: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing.xs,
    },
    reductionBadge: {
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: theme.borderRadius.full,
    },
    copyBtn: {
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: theme.borderRadius.full,
    },
    summaryText: {
      lineHeight: 24,
    },
    statsRow: {
      borderTopWidth: 1,
      borderTopColor: theme.colors.divider,
      paddingTop: theme.spacing.sm,
      marginTop: theme.spacing.xs,
    },
    emptyOutput: {
      flex: 1,
      minHeight: 120,
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing.sm,
    },
    bottomPad: {
      height: theme.spacing.xl,
    },
  });

export default SummarizerScreen;
