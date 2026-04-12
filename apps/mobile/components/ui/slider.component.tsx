import React, { useState, useEffect } from "react";
import { View, StyleSheet } from "react-native";
import { GestureDetector, Gesture } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  runOnJS,
  withSpring,
} from "react-native-reanimated";
import { useTheme } from "@react-navigation/native";
import * as Haptics from "expo-haptics";

interface SliderProps {
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
}

export const CustomSlider = ({ min, max, step = 1, value, onChange }: SliderProps) => {
  const { colors } = useTheme();
  const [containerWidth, setContainerWidth] = useState(0);
  const knobPosX = useSharedValue(0);
  const context = useSharedValue(0);

  // Sync initial and updated prop value to shared value
  useEffect(() => {
    if (containerWidth > 0) {
      const pos = ((value - min) / (max - min)) * containerWidth;
      knobPosX.value = withSpring(pos, { damping: 20, stiffness: 150 });
    }
  }, [value, containerWidth, min, max]);

  const onUpdate = (x: number) => {
    "worklet";
    const rawValue = (x / containerWidth) * (max - min) + min;
    const steppedValue = Math.round(rawValue / step) * step;
    const clampedValue = Math.max(min, Math.min(max, steppedValue));
    
    runOnJS(handleValueChange)(clampedValue);
  };

  const handleValueChange = (newVal: number) => {
    if (newVal !== value) {
      onChange(newVal);
    }
  };

  const panGesture = Gesture.Pan()
    .onStart(() => {
      context.value = knobPosX.value;
    })
    .onUpdate((event) => {
      let nextX = context.value + event.translationX;
      if (nextX < 0) nextX = 0;
      if (nextX > containerWidth) nextX = containerWidth;
      knobPosX.value = nextX;
      
      // We don't call runOnJS here to avoid crashing the JS thread with too many updates
      // Instead, we'll sync the value only at the end
    })
    .onEnd(() => {
      const rawValue = (knobPosX.value / containerWidth) * (max - min) + min;
      const steppedValue = Math.round(rawValue / step) * step;
      const clampedValue = Math.max(min, Math.min(max, steppedValue));
      
      runOnJS(handleValueChange)(clampedValue);
      
      const finalPos = ((clampedValue - min) / (max - min)) * containerWidth;
      knobPosX.value = withSpring(finalPos);
    });

  const animatedKnobStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: knobPosX.value - 14 }],
  }));

  const animatedProgressStyle = useAnimatedStyle(() => ({
    width: knobPosX.value,
  }));

  return (
    <View 
      style={styles.container} 
      onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
    >
      <View style={[styles.track, { backgroundColor: colors.border + "40" }]}>
        <Animated.View style={[styles.progress, { backgroundColor: colors.primary }, animatedProgressStyle]} />
      </View>
      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.knob, { backgroundColor: colors.card, borderColor: colors.primary }, animatedKnobStyle]}>
          <View style={[styles.knobInner, { backgroundColor: colors.primary }]} />
        </Animated.View>
      </GestureDetector>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 44,
    justifyContent: "center",
    width: "100%",
    marginVertical: 10,
  },
  track: {
    height: 8,
    borderRadius: 4,
    width: "100%",
    position: "relative",
    overflow: "hidden",
  },
  progress: {
    height: "100%",
  },
  knob: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    position: "absolute",
    top: 8,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  knobInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});
