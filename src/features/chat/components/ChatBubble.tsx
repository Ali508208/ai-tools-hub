// ─────────────────────────────────────────────────────────────────
// ChatBubble — individual message bubble
// ─────────────────────────────────────────────────────────────────
import React from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "../../../core/theme/ThemeProvider";
import { AppText } from "../../../core/components";
import { formatTime } from "../../../core/utils/helpers";
import type { ChatMessage } from "../../../core/types";

interface ChatBubbleProps {
  message: ChatMessage;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
  const { theme } = useTheme();
  const isUser = message.role === "user";

  return (
    <View
      style={[
        styles.container,
        isUser ? styles.userContainer : styles.aiContainer,
      ]}
    >
      {/* AI avatar indicator */}
      {!isUser ? (
        <View
          style={[
            styles.avatar,
            { backgroundColor: theme.colors.primary + "20" },
          ]}
        >
          <AppText variant="labelLarge">🤖</AppText>
        </View>
      ) : null}

      <View style={styles.bubbleWrapper}>
        <View
          style={[
            styles.bubble,
            isUser
              ? [styles.userBubble, { backgroundColor: theme.colors.primary }]
              : [
                  styles.aiBubble,
                  {
                    backgroundColor: theme.colors.surfaceElevated,
                    borderColor: theme.colors.border,
                  },
                ],
          ]}
        >
          <AppText
            variant="bodyMedium"
            color={isUser ? theme.colors.textInverse : theme.colors.text}
            style={styles.messageText}
          >
            {message.content}
          </AppText>
        </View>

        <AppText
          variant="labelSmall"
          color={theme.colors.textDisabled}
          style={[styles.timestamp, isUser ? styles.userTimestamp : null]}
        >
          {formatTime(message.timestamp)}
        </AppText>
      </View>

      {/* User avatar */}
      {isUser ? (
        <View
          style={[
            styles.avatar,
            { backgroundColor: theme.colors.primary + "20" },
          ]}
        >
          <AppText variant="labelLarge">👤</AppText>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  userContainer: {
    justifyContent: "flex-end",
  },
  aiContainer: {
    justifyContent: "flex-start",
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  bubbleWrapper: {
    maxWidth: "72%",
    gap: 3,
  },
  bubble: {
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  userBubble: {
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    borderBottomLeftRadius: 4,
    borderWidth: 1,
  },
  messageText: {
    lineHeight: 22,
  },
  timestamp: {
    marginLeft: 4,
  },
  userTimestamp: {
    textAlign: "right",
    marginRight: 4,
  },
});
