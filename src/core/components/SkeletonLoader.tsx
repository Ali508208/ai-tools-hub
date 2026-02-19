// ─────────────────────────────────────────────────────────────────
// SkeletonLoader — shimmer loading placeholder
// ─────────────────────────────────────────────────────────────────
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View, ViewStyle } from "react-native";
import { useTheme } from "../theme/ThemeProvider";

interface SkeletonLoaderProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  width = "100%",
  height = 16,
  borderRadius = 8,
  style,
}) => {
  const { theme } = useTheme();
  const shimmer = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(shimmer, {
          toValue: 0,
          duration: 900,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [shimmer]);

  const opacity = shimmer.interpolate({
    inputRange: [0, 1],
    outputRange: [0.5, 1],
  });

  return (
    <Animated.View
      style={[
        styles.base,
        {
          width: width as number,
          height,
          borderRadius,
          backgroundColor: theme.colors.skeleton,
          opacity,
        },
        style,
      ]}
    />
  );
};

// Skeleton card preset
export const SkeletonCard: React.FC = () => {
  const { theme } = useTheme();
  return (
    <View
      style={[
        styles.cardContainer,
        {
          backgroundColor: theme.colors.cardBackground,
          borderRadius: theme.borderRadius.lg,
          borderColor: theme.colors.border,
        },
      ]}
    >
      <SkeletonLoader height={14} width="45%" />
      <View style={styles.gap} />
      <SkeletonLoader height={24} width="30%" />
      <View style={styles.gap} />
      <SkeletonLoader height={12} width="60%" />
    </View>
  );
};

const styles = StyleSheet.create({
  base: {},
  cardContainer: {
    padding: 16,
    borderWidth: 1,
  },
  gap: {
    height: 8,
  },
});

export default SkeletonLoader;
