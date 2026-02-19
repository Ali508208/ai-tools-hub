// ─────────────────────────────────────────────────────────────────
// WaveAnimation — SVG-based audio waveform (React Native Views)
// Used in Voice Assistant screen during listening state
// ─────────────────────────────────────────────────────────────────
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { useTheme } from "../../../core/theme/ThemeProvider";

interface WaveAnimationProps {
  isActive: boolean;
  barCount?: number;
  color?: string;
}

export const WaveAnimation: React.FC<WaveAnimationProps> = ({
  isActive,
  barCount = 18,
  color,
}) => {
  const { theme } = useTheme();
  const barColor = color ?? theme.colors.primary;

  const bars = Array.from(
    { length: barCount },
    (_, i) => useRef(new Animated.Value(0.2)).current,
  );

  useEffect(() => {
    if (isActive) {
      const animations = bars.map((bar, i) => {
        const randomDuration = 300 + Math.random() * 400;
        return Animated.loop(
          Animated.sequence([
            Animated.delay(i * 40),
            Animated.timing(bar, {
              toValue: 0.2 + Math.random() * 0.8,
              duration: randomDuration,
              useNativeDriver: true,
            }),
            Animated.timing(bar, {
              toValue: 0.1 + Math.random() * 0.3,
              duration: randomDuration * 0.8,
              useNativeDriver: true,
            }),
          ]),
        );
      });

      animations.forEach((a) => a.start());
      return () => animations.forEach((a) => a.stop());
    } else {
      // Reset all bars to baseline
      bars.forEach((bar) => {
        bar.stopAnimation();
        Animated.timing(bar, {
          toValue: 0.15,
          duration: 300,
          useNativeDriver: true,
        }).start();
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive]);

  return (
    <View style={styles.container}>
      {bars.map((bar, i) => (
        <Animated.View
          key={i}
          style={[
            styles.bar,
            {
              backgroundColor: barColor,
              opacity: isActive ? 0.85 : 0.2,
              transform: [{ scaleY: bar }],
            },
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 60,
    gap: 3,
    paddingHorizontal: 8,
  },
  bar: {
    width: 5,
    height: 48,
    borderRadius: 3,
  },
});

export default WaveAnimation;
