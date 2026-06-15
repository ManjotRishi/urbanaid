import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {CategoryTone} from '../types';
import {theme} from '../theme';

type CategoryCardProps = {
  badge: string;
  title: string;
  subtitle?: string;
  active?: boolean;
  tone?: CategoryTone;
  onPress?: () => void;
};

export function CategoryCard({
  badge,
  title,
  subtitle,
  active = false,
  tone = 'neutral',
  onPress,
}: CategoryCardProps) {
  const palette =
    tone === 'emergency'
      ? styles.emergencyTone
      : tone === 'service'
        ? styles.serviceTone
        : styles.neutralTone;

  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.card,
        palette,
        active && styles.activeCard,
        pressed && styles.pressed,
      ]}>
      <View style={[styles.badge, active && styles.activeBadge]}>
        <Text style={[styles.badgeText, active && styles.activeBadgeText]}>
          {badge}
        </Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 156,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  emergencyTone: {
    backgroundColor: theme.colors.emergencySoft,
    borderColor: '#F8C5B8',
  },
  serviceTone: {
    backgroundColor: theme.colors.serviceSoft,
    borderColor: '#BCE6D8',
  },
  neutralTone: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
  },
  activeCard: {
    borderColor: theme.colors.trust,
    shadowColor: theme.colors.shadow,
    shadowOpacity: 0.12,
    shadowOffset: {width: 0, height: 8},
    shadowRadius: 14,
    elevation: 3,
  },
  pressed: {
    opacity: 0.92,
  },
  badge: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.76)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeBadge: {
    backgroundColor: theme.colors.trust,
  },
  badgeText: {
    color: theme.colors.text,
    fontSize: theme.typography.caption,
    fontWeight: '800',
  },
  activeBadgeText: {
    color: theme.colors.surface,
  },
  content: {
    gap: 4,
  },
  title: {
    color: theme.colors.text,
    fontSize: theme.typography.body,
    fontWeight: '700',
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontSize: theme.typography.caption,
    lineHeight: 18,
  },
});
