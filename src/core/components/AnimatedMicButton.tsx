// ─────────────────────────────────────────────────────────────────
// AnimatedMicButton — pulsing microphone button for voice screen
// ─────────────────────────────────────────────────────────────────
import React, { useEffect, useRef } from "react";
import {
  Animated,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { useTheme } from "../theme/ThemeProvider";

interface AnimatedMicButtonProps {
  isListening: boolean;
  onPress: () => void;
  size?: number;
  style?: ViewStyle;
}

export const AnimatedMicButton: React.FC<AnimatedMicButtonProps> = ({
  isListening,
  onPress,
  size = 80,
  style,
}) => {
  const { theme } = useTheme();

  // Pulse animation rings
  const ring1 = useRef(new Animated.Value(1)).current;
  const ring2 = useRef(new Animated.Value(1)).current;
  const ring3 = useRef(new Animated.Value(1)).current;
  const ring1Opacity = useRef(new Animated.Value(0.6)).current;
  const ring2Opacity = useRef(new Animated.Value(0.4)).current;
  const ring3Opacity = useRef(new Animated.Value(0.2)).current;

  const buttonScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isListening) {
      // Start pulsing rings
      const createPulse = (
        scale: Animated.Value,
        opacity: Animated.Value,
        delay: number,
      ) =>
        Animated.loop(
          Animated.sequence([
            Animated.delay(delay),
            Animated.parallel([
              Animated.timing(scale, {
                toValue: 1.8,
                duration: 1000,
                useNativeDriver: true,
              }),
              Animated.timing(opacity, {
                toValue: 0,
                duration: 1000,
                useNativeDriver: true,
              }),
            ]),
            Animated.parallel([
              Animated.timing(scale, {
                toValue: 1,
                duration: 0,
                useNativeDriver: true,
              }),
              Animated.timing(opacity, {
                toValue: 0.6,
                duration: 0,
                useNativeDriver: true,
              }),
            ]),
          ]),
        );

      const p1 = createPulse(ring1, ring1Opacity, 0);
      const p2 = createPulse(ring2, ring2Opacity, 300);
      const p3 = createPulse(ring3, ring3Opacity, 600);

      p1.start();
      p2.start();
      p3.start();

      // Button scale breathe
      Animated.loop(
        Animated.sequence([
          Animated.timing(buttonScale, {
            toValue: 1.07,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(buttonScale, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
        ]),
      ).start();

      return () => {
        p1.stop();
        p2.stop();
        p3.stop();
      };
    } else {
      // Reset
      ring1.stopAnimation();
      ring2.stopAnimation();
      ring3.stopAnimation();
      buttonScale.stopAnimation();

      Animated.parallel([
        Animated.timing(ring1, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(ring2, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(ring3, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(ring1Opacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(ring2Opacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(ring3Opacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(buttonScale, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isListening]);

  const ringColor = isListening
    ? theme.colors.error + "CC"
    : theme.colors.primary + "CC";

  const buttonBg = isListening ? theme.colors.error : theme.colors.primary;

  const ringStyle = (
    scale: Animated.Value,
    opacity: Animated.Value,
  ): ViewStyle => ({
    position: "absolute",
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor: ringColor,
    transform: [{ scale }],
    opacity: opacity as unknown as number,
  });

  return (
    <View style={[styles.container, style]}>
      {/* Pulsing rings */}
      <Animated.View style={ringStyle(ring3, ring3Opacity)} />
      <Animated.View style={ringStyle(ring2, ring2Opacity)} />
      <Animated.View style={ringStyle(ring1, ring1Opacity)} />

      {/* Main button */}
      <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
        <TouchableOpacity
          onPress={onPress}
          activeOpacity={0.85}
          style={[
            styles.button,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
              backgroundColor: buttonBg,
            },
          ]}
        >
          {/* Mic SVG-like drawn with View */}
          <View style={styles.micIcon}>
            <View
              style={[
                styles.micBody,
                { backgroundColor: "white", borderRadius: 8 },
              ]}
            />
            <View style={[styles.micBase, { borderColor: "white" }]} />
            <View style={[styles.micStand, { backgroundColor: "white" }]} />
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  micIcon: {
    alignItems: "center",
    justifyContent: "center",
    width: 28,
    height: 36,
  },
  micBody: {
    width: 16,
    height: 22,
  },
  micBase: {
    width: 24,
    height: 12,
    borderWidth: 2.5,
    borderRadius: 12,
    borderBottomWidth: 0,
    marginTop: 2,
  },
  micStand: {
    width: 2.5,
    height: 6,
    marginTop: 1,
  },
});

export default AnimatedMicButton;
