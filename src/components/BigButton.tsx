import React from 'react';
import {Pressable, StyleSheet, Text, ViewStyle} from 'react-native';
import {theme} from '../theme';

type BigButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'large' | 'small';
  style?: ViewStyle;
};

export function BigButton({
  label,
  onPress,
  variant = 'primary',
  size = 'large',
  style,
}: BigButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.button,
        styles[variant],
        size === 'small' ? styles.smallButton : styles.largeButton,
        pressed && styles.pressed,
        style,
      ]}>
      <Text
        style={[
          styles.label,
          variant === 'ghost' ? styles.ghostLabel : styles.solidLabel,
          size === 'small' && styles.smallLabel,
        ]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: theme.colors.trust,
  },
  secondary: {
    backgroundColor: theme.colors.service,
  },
  danger: {
    backgroundColor: theme.colors.emergency,
  },
  ghost: {
    backgroundColor: theme.colors.surfaceMuted,
  },
  largeButton: {
    minHeight: 52,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  smallButton: {
    minHeight: 40,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  pressed: {
    opacity: 0.88,
  },
  label: {
    fontWeight: '700',
    fontSize: theme.typography.body,
  },
  solidLabel: {
    color: theme.colors.surface,
  },
  ghostLabel: {
    color: theme.colors.text,
  },
  smallLabel: {
    fontSize: 13,
  },
});
