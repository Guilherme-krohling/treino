import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Polygon, Line, Circle, Text as SvgText } from 'react-native-svg';
import Colors from '@/constants/Colors';
import { BorderRadius, Spacing } from '@/constants/spacing';
import { FontSizes, FontWeights } from '@/constants/typography';

interface MuscleRadarProps {
  labels: string[];
  values: number[]; // 0-1 range
}

export default function MuscleRadar({ labels, values }: MuscleRadarProps) {
  const size = 220;
  const center = size / 2;
  const maxRadius = 80;
  const levels = 4;

  // Calculate polygon points for a given scale
  const getPoints = (scale: number): string => {
    return labels.map((_, i) => {
      const angle = (Math.PI * 2 * i) / labels.length - Math.PI / 2;
      const x = center + Math.cos(angle) * maxRadius * scale;
      const y = center + Math.sin(angle) * maxRadius * scale;
      return `${x},${y}`;
    }).join(' ');
  };

  // Label positions
  const getLabelPos = (index: number) => {
    const angle = (Math.PI * 2 * index) / labels.length - Math.PI / 2;
    const labelRadius = maxRadius + 25;
    return {
      x: center + Math.cos(angle) * labelRadius,
      y: center + Math.sin(angle) * labelRadius,
    };
  };

  // Data polygon points
  const dataPoints = labels.map((_, i) => {
    const angle = (Math.PI * 2 * i) / labels.length - Math.PI / 2;
    const x = center + Math.cos(angle) * maxRadius * values[i];
    const y = center + Math.sin(angle) * maxRadius * values[i];
    return `${x},${y}`;
  }).join(' ');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ATIVAÇÃO MUSCULAR</Text>
      <View style={styles.chartWrapper}>
        <Svg width={size} height={size}>
          {/* Grid levels */}
          {Array.from({ length: levels }).map((_, i) => (
            <Polygon
              key={`grid-${i}`}
              points={getPoints((i + 1) / levels)}
              fill="none"
              stroke={Colors.backgroundElevated}
              strokeWidth={1}
            />
          ))}

          {/* Axis lines */}
          {labels.map((_, i) => {
            const angle = (Math.PI * 2 * i) / labels.length - Math.PI / 2;
            const x2 = center + Math.cos(angle) * maxRadius;
            const y2 = center + Math.sin(angle) * maxRadius;
            return (
              <Line
                key={`axis-${i}`}
                x1={center}
                y1={center}
                x2={x2}
                y2={y2}
                stroke={Colors.backgroundElevated}
                strokeWidth={1}
              />
            );
          })}

          {/* Data polygon */}
          <Polygon
            points={dataPoints}
            fill={Colors.primaryMuted}
            stroke={Colors.primary}
            strokeWidth={2}
          />

          {/* Data points (dots) */}
          {labels.map((_, i) => {
            const angle = (Math.PI * 2 * i) / labels.length - Math.PI / 2;
            const x = center + Math.cos(angle) * maxRadius * values[i];
            const y = center + Math.sin(angle) * maxRadius * values[i];
            return (
              <Circle
                key={`dot-${i}`}
                cx={x}
                cy={y}
                r={4}
                fill={Colors.primary}
              />
            );
          })}

          {/* Labels */}
          {labels.map((label, i) => {
            const pos = getLabelPos(i);
            return (
              <SvgText
                key={`label-${i}`}
                x={pos.x}
                y={pos.y}
                fill={Colors.textSecondary}
                fontSize={11}
                fontWeight="500"
                textAnchor="middle"
                alignmentBaseline="middle"
              >
                {label}
              </SvgText>
            );
          })}
        </Svg>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  title: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.semibold,
    letterSpacing: 1.5,
    marginBottom: Spacing.md,
    alignSelf: 'flex-start',
  },
  chartWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
