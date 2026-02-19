// ─────────────────────────────────────────────────────────────────
// ImageGeneratorScreen — AI Image Generation UI
// ─────────────────────────────────────────────────────────────────
import React, { useCallback, useState } from "react";
import {
  Image,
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
import {
  IMAGE_PROMPTS,
  PLACEHOLDER_IMAGES,
} from "../../../core/constants/dummyData";
import {
  AppButton,
  AppCard,
  AppInput,
  AppLoader,
  AppText,
} from "../../../core/components";
import { delay, pickRandom } from "../../../core/utils/helpers";

const ImageGeneratorScreen: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const navigation = useNavigation();
  const styles = makeStyles(theme);

  const generatedImageUrl = useAppStore((s) => s.generatedImageUrl);
  const isGeneratingImage = useAppStore((s) => s.isGeneratingImage);
  const setGeneratedImage = useAppStore((s) => s.setGeneratedImage);
  const setIsGeneratingImage = useAppStore((s) => s.setIsGeneratingImage);
  const setLastImagePrompt = useAppStore((s) => s.setLastImagePrompt);

  const [prompt, setPrompt] = useState("");
  const [savedFeedback, setSavedFeedback] = useState(false);

  const handleGenerate = useCallback(async () => {
    const trimmed = prompt.trim();
    if (!trimmed || isGeneratingImage) return;

    setIsGeneratingImage(true);
    setGeneratedImage(null);
    setLastImagePrompt(trimmed);

    // Simulate generation delay
    await delay(2200 + Math.random() * 1000);

    const fakeUrl = pickRandom(PLACEHOLDER_IMAGES) + `?t=${Date.now()}`;
    setGeneratedImage(fakeUrl);
    setIsGeneratingImage(false);
  }, [
    prompt,
    isGeneratingImage,
    setIsGeneratingImage,
    setGeneratedImage,
    setLastImagePrompt,
  ]);

  const handleSave = useCallback(() => {
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2000);
  }, []);

  const handleSamplePrompt = useCallback((sample: string) => {
    setPrompt(sample);
  }, []);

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
          {t(Strings.imageTitle)}
        </AppText>
        <View style={styles.headerRight} />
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
          {/* ── Prompt Input ───────────────────────────── */}
          <AppCard style={styles.inputCard}>
            <AppText
              variant="labelLarge"
              weight="semibold"
              color={theme.colors.textSecondary}
            >
              {t(Strings.imagePromptLabel)}
            </AppText>
            <AppInput
              value={prompt}
              onChangeText={setPrompt}
              placeholder={t(Strings.imagePromptPlaceholder)}
              multiline
              numberOfLines={3}
              inputStyle={styles.promptInput}
              style={styles.promptInputContainer}
            />
            <AppText variant="labelSmall" color={theme.colors.textDisabled}>
              💡 {t(Strings.imageHint)}
            </AppText>
          </AppCard>

          {/* ── Quick Prompt Suggestions ───────────────── */}
          <View style={styles.suggestionsSection}>
            <AppText
              variant="labelMedium"
              weight="medium"
              color={theme.colors.textSecondary}
            >
              Quick prompts:
            </AppText>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsRow}
            >
              {IMAGE_PROMPTS.map((p) => (
                <TouchableOpacity
                  key={p}
                  onPress={() => handleSamplePrompt(p)}
                  activeOpacity={0.7}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: theme.colors.primary + "12",
                      borderColor: theme.colors.primary + "30",
                    },
                  ]}
                >
                  <AppText
                    variant="labelSmall"
                    color={theme.colors.primary}
                    numberOfLines={1}
                  >
                    {p.length > 30 ? p.slice(0, 27) + "..." : p}
                  </AppText>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* ── Generate Button ────────────────────────── */}
          <AppButton
            label={
              isGeneratingImage
                ? t(Strings.imageGenerating)
                : t(Strings.imageGenerate)
            }
            onPress={handleGenerate}
            loading={isGeneratingImage}
            disabled={!prompt.trim()}
            fullWidth
            size="lg"
            style={styles.generateBtn}
          />

          {/* ── Generated Image ────────────────────────── */}
          <AppCard style={styles.imageCard} padding="none">
            {isGeneratingImage ? (
              <View style={styles.loadingContainer}>
                <AppLoader size="large" />
                <AppText
                  variant="bodyMedium"
                  color={theme.colors.textSecondary}
                  align="center"
                >
                  {t(Strings.imageGenerating)}
                </AppText>
                <AppText
                  variant="labelSmall"
                  color={theme.colors.textDisabled}
                  align="center"
                >
                  Creating your masterpiece...
                </AppText>
              </View>
            ) : generatedImageUrl ? (
              <View>
                <Image
                  source={{ uri: generatedImageUrl }}
                  style={styles.generatedImage}
                  resizeMode="cover"
                />
                <View style={styles.imageActions}>
                  <AppButton
                    label={
                      savedFeedback
                        ? `✓ ${t(Strings.imageSaved)}`
                        : t(Strings.imageSave)
                    }
                    onPress={handleSave}
                    variant="primary"
                    size="sm"
                    style={styles.saveBtn}
                  />
                  <AppButton
                    label={t(Strings.imageShare)}
                    onPress={() => {}}
                    variant="outline"
                    size="sm"
                    style={styles.shareBtn}
                  />
                </View>
              </View>
            ) : (
              <View style={styles.emptyImageContainer}>
                <AppText variant="displaySmall" align="center">
                  🎨
                </AppText>
                <AppText
                  variant="bodyMedium"
                  color={theme.colors.textSecondary}
                  align="center"
                >
                  {t(Strings.imageNoResult)}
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
    headerRight: { width: 40 },
    scroll: { flex: 1 },
    content: {
      padding: theme.spacing.md,
      gap: theme.spacing.md,
    },
    inputCard: {
      gap: theme.spacing.sm,
    },
    promptInputContainer: {
      minHeight: 80,
    },
    promptInput: {
      minHeight: 72,
      textAlignVertical: "top",
    },
    suggestionsSection: {
      gap: theme.spacing.xs,
    },
    chipsRow: {
      paddingVertical: 4,
      gap: theme.spacing.xs,
    },
    chip: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: theme.borderRadius.full,
      borderWidth: 1,
      maxWidth: 200,
    },
    generateBtn: {
      borderRadius: theme.borderRadius.lg,
    },
    imageCard: {
      overflow: "hidden",
      minHeight: 260,
    },
    loadingContainer: {
      minHeight: 260,
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing.sm,
      padding: theme.spacing.lg,
    },
    generatedImage: {
      width: "100%",
      height: 280,
      borderTopLeftRadius: theme.borderRadius.lg,
      borderTopRightRadius: theme.borderRadius.lg,
    },
    imageActions: {
      flexDirection: "row",
      gap: theme.spacing.sm,
      padding: theme.spacing.md,
    },
    saveBtn: {
      flex: 1,
    },
    shareBtn: {
      flex: 1,
    },
    emptyImageContainer: {
      minHeight: 260,
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing.sm,
      padding: theme.spacing.lg,
    },
    bottomPad: {
      height: theme.spacing.xl,
    },
  });

export default ImageGeneratorScreen;
