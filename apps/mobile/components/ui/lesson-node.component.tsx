import React from "react";
import { IconComponent } from "@/components/icons/icon.component";
import { ColorHelper } from "@/helpers/color.helper";
import { Unit } from "@/hooks/use-unit";
import { useTheme } from "expo-router";
import { Check, Lock } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";

interface LessonNodeProps {
  unit: Unit;
  onPress: () => void;
  index: number;
  isLast?: boolean;
}

// Horizontal offset logic (serpentine)
const getXOffset = (idx: number) => {
  
  // pattern: middle -> right -> middle -> left -> repeat
  const pattern = [0, 65, 0, -65];
  return pattern[idx % pattern.length];
};

const ITEM_HEIGHT = 180; // Total height between node centers

export const LessonNodeComponent: React.FC<LessonNodeProps> = ({
  unit,
  onPress,
  index,
  isLast,
}) => {
  const { colors: themeColors } = useTheme();
  const colors = themeColors as any;
  const isCompleted = unit.status === "completed";
  const isLocked = unit.status === "locked";
  const isInProgress = unit.status === "in-progress";
  const isCurrent = unit.status === "available" || isInProgress;

  const nodeColor = isLocked ? colors.surface || colors.card : unit.color || colors.primary;
  const shadowColor = isLocked
    ? colors.grid || colors.border
    : ColorHelper.darken(nodeColor, -0.2);
  const lineColor = colors.grid || colors.border;
  const lipHeight = 8;
  const xOffset = getXOffset(index);

  return (
    <View style={styles.container}>
      {/* Background Connecting Line (drawn only if not last) */}
      {!isLast && (
        <View
          style={[
            styles.lineBackdrop,
            { left: "50%", transform: [{ translateX: xOffset }] },
          ]}
        >
          <Svg height={ITEM_HEIGHT * 2} width={200} style={styles.svgLine}>
            {(() => {
              const x1 = 100;
              const y1 = 110;
              const x2 = 100 + (getXOffset(index + 1) - xOffset);
              const y2 = ITEM_HEIGHT + 110;

              // Smooth curve using cubic bezier
              const d = `M ${x1} ${y1} C ${x1} ${y1 + 50}, ${x2} ${y2 - 50}, ${x2} ${y2}`;

              return (
                <>
                  <Path
                    d={d}
                    stroke={lineColor}
                    strokeWidth={14}
                    strokeLinecap="round"
                    fill="none"
                  />
                  {isCompleted && (
                    <Path
                      d={d}
                      stroke={unit.color}
                      strokeWidth={14}
                      strokeLinecap="round"
                      fill="none"
                    />
                  )}
                </>
              );
            })()}
          </Svg>
        </View>
      )}

      {/* Node Content */}
      <View style={{ paddingTop: 20, transform: [{ translateX: xOffset }], alignItems: "center" }}>
        {/* Placeholder or Bubble ensures the node is always perfectly locked at the same Y pos */}
        <View style={{ height: 45, marginBottom: 5, justifyContent: 'flex-end', alignItems: 'center' }}>
            {isCurrent && !isCompleted && (
              <View style={[styles.bubble, { backgroundColor: colors.danger || colors.notification }]}>
                <Text style={styles.bubbleText}>COMEÇAR</Text>
                <View style={[styles.bubbleArrow, { borderTopColor: colors.danger || colors.notification }]} />
              </View>
            )}
        </View>

        {/* The 3D Circle Node */}
        <Pressable
          onPress={onPress}
          disabled={isLocked}
          style={({ pressed: _pressed }) => [
            styles.nodeContainer,
            { backgroundColor: shadowColor }
          ]}
        >
          {({ pressed }) => (
            <View
              style={[
                styles.nodeFace,
                {
                  backgroundColor: nodeColor,
                  transform: [{ translateY: pressed && !isLocked ? 0 : -lipHeight }],
                },
              ]}
            >
              {isLocked ? (
                <Lock size={32} color={colors.mutedText || colors.text} />
              ) : isCompleted ? (
                <Check size={36} color="white" strokeWidth={4} />
              ) : (
                <IconComponent icon={unit.icon} size={36} color="white" />
              )}
            </View>
          )}
        </Pressable>

        {/* Lesson Title Label */}
        <View style={styles.titleWrapper}>
          <Text
            style={[
              styles.nodeTitle,
              {
                color: colors.text,
                textShadowColor: "rgba(0, 0, 0, 0.75)",
              },
              isLocked && styles.lockedText,
            ]}
          >
            {unit.title}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: ITEM_HEIGHT,
    width: "100%",
    alignItems: "center",
  },
  lineBackdrop: {
    position: "absolute",
    top: 0,
    height: ITEM_HEIGHT,
    width: 200,
    marginLeft: -100, // Center Svg
  },
  svgLine: {
    overflow: "visible",
  },
  nodeContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "flex-end",
  },
  nodeFace: {
    width: "100%",
    height: "100%",
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  titleWrapper: {
    marginTop: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    // Using a subtle backdrop or just shadow
  },
  nodeTitle: {
    fontSize: 14,
    fontFamily: "SpaceGroteskBold",
    textAlign: "center",
    maxWidth: 160,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  lockedText: {
    opacity: 0.5,
    textShadowColor: "transparent",
  },
  bubble: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  bubbleText: {
    color: "white",
    fontSize: 14,
    fontFamily: "SpaceGroteskBold",
  },
  bubbleArrow: {
    position: "absolute",
    bottom: -8,
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderTopWidth: 8,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
  },
});

