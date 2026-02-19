// ─────────────────────────────────────────────────────────────────
// ChatScreen — ChatGPT-style AI chat UI
// ─────────────────────────────────────────────────────────────────
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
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
import { AI_RESPONSES } from "../../../core/constants/dummyData";
import { AppInput, AppText, AppModal } from "../../../core/components";
import { generateId, pickRandom, delay } from "../../../core/utils/helpers";

import { ChatBubble } from "../components/ChatBubble";
import { TypingIndicator } from "../components/TypingIndicator";
import type { ChatMessage } from "../../../core/types";

const ChatScreen: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const navigation = useNavigation();
  const styles = makeStyles(theme);

  const chatMessages = useAppStore((s) => s.chatMessages);
  const isChatTyping = useAppStore((s) => s.isChatTyping);
  const addChatMessage = useAppStore((s) => s.addChatMessage);
  const setIsChatTyping = useAppStore((s) => s.setIsChatTyping);
  const clearChat = useAppStore((s) => s.clearChat);

  const [inputText, setInputText] = useState("");
  const [showClearModal, setShowClearModal] = useState(false);
  const flatListRef = useRef<FlatList<ChatMessage>>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (chatMessages.length > 0) {
      setTimeout(
        () => flatListRef.current?.scrollToEnd({ animated: true }),
        100,
      );
    }
  }, [chatMessages, isChatTyping]);

  const handleSend = useCallback(async () => {
    const text = inputText.trim();
    if (!text || isChatTyping) return;

    setInputText("");

    // Add user message
    const userMsg: ChatMessage = {
      id: generateId(),
      role: "user",
      content: text,
      timestamp: new Date(),
    };
    addChatMessage(userMsg);

    // Simulate AI typing delay
    setIsChatTyping(true);
    const thinkTime = 1000 + Math.random() * 1500;
    await delay(thinkTime);

    // Add AI response
    const aiMsg: ChatMessage = {
      id: generateId(),
      role: "assistant",
      content: pickRandom(AI_RESPONSES),
      timestamp: new Date(),
    };
    setIsChatTyping(false);
    addChatMessage(aiMsg);
  }, [inputText, isChatTyping, addChatMessage, setIsChatTyping]);

  const handleClearConfirm = useCallback(() => {
    clearChat();
    setShowClearModal(false);
  }, [clearChat]);

  const renderItem = useCallback(
    ({ item }: { item: ChatMessage }) => <ChatBubble message={item} />,
    [],
  );

  return (
    <SafeAreaView style={[styles.safeArea]} edges={["top", "left", "right"]}>
      <StatusBar
        barStyle={theme.mode === "dark" ? "light-content" : "dark-content"}
        backgroundColor={theme.colors.surface}
      />

      {/* ── Header ────────────────────────────────────────── */}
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

        <View style={styles.headerCenter}>
          <View
            style={[
              styles.statusDot,
              { backgroundColor: theme.colors.success },
            ]}
          />
          <View>
            <AppText
              variant="titleMedium"
              weight="bold"
              color={theme.colors.text}
            >
              {t(Strings.chatTitle)}
            </AppText>
            <AppText
              variant="labelSmall"
              color={theme.colors.success}
              weight="medium"
            >
              Online
            </AppText>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => setShowClearModal(true)}
          activeOpacity={0.7}
          style={styles.clearBtn}
        >
          <AppText
            variant="labelLarge"
            color={theme.colors.error}
            weight="medium"
          >
            {t(Strings.chatClear)}
          </AppText>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      >
        {/* ── Messages list ──────────────────────────────── */}
        <FlatList
          ref={flatListRef}
          data={chatMessages}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={isChatTyping ? <TypingIndicator /> : null}
        />

        {/* ── Input bar ─────────────────────────────────── */}
        <View
          style={[
            styles.inputBar,
            {
              backgroundColor: theme.colors.surface,
              borderTopColor: theme.colors.border,
            },
          ]}
        >
          <AppInput
            value={inputText}
            onChangeText={setInputText}
            placeholder={t(Strings.chatPlaceholder)}
            onSubmitEditing={handleSend}
            returnKeyType="send"
            multiline
            maxLength={2000}
            containerStyle={styles.inputContainer}
            inputStyle={styles.inputField}
          />
          <TouchableOpacity
            onPress={handleSend}
            activeOpacity={0.8}
            disabled={!inputText.trim() || isChatTyping}
            style={[
              styles.sendBtn,
              {
                backgroundColor:
                  inputText.trim() && !isChatTyping
                    ? theme.colors.primary
                    : theme.colors.textDisabled,
              },
            ]}
          >
            <AppText variant="titleMedium" color="#fff">
              ↑
            </AppText>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      {/* ── Clear confirmation modal ───────────────────── */}
      <AppModal
        visible={showClearModal}
        title={t(Strings.chatClearConfirm)}
        message={t(Strings.chatClearMessage)}
        confirmLabel={t(Strings.chatClearYes)}
        cancelLabel={t(Strings.chatClearNo)}
        onConfirm={handleClearConfirm}
        onCancel={() => setShowClearModal(false)}
        destructive
      />
    </SafeAreaView>
  );
};

const makeStyles = (theme: ReturnType<typeof useTheme>["theme"]) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    flex: {
      flex: 1,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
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
    headerCenter: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing.sm,
      marginLeft: 4,
    },
    statusDot: {
      width: 10,
      height: 10,
      borderRadius: 5,
    },
    clearBtn: {
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
    },
    listContent: {
      paddingTop: theme.spacing.md,
      paddingBottom: theme.spacing.md,
    },
    inputBar: {
      flexDirection: "row",
      alignItems: "flex-end",
      gap: theme.spacing.sm,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      borderTopWidth: 1,
    },
    inputContainer: {
      flex: 1,
    },
    inputField: {
      maxHeight: 100,
    },
    sendBtn: {
      width: 44,
      height: 44,
      borderRadius: 22,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 2,
    },
  });

export default ChatScreen;
