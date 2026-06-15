import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {theme} from '../theme';

type EmergencyCardProps = {
  badge: string;
  title: string;
  subtitle: string;
  active?: boolean;
  onPress: () => void;
};

export function EmergencyCard({
  badge,
  title,
  subtitle,
  active = false,
  onPress,
}: EmergencyCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.card,
        active && styles.activeCard,
        pressed && styles.pressed,
      ]}>
      <View style={styles.topRow}>
        <View style={[styles.badge, active && styles.activeBadge]}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
        <Text style={styles.tag}>{active ? 'Selected' : 'Tap to view'}</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: '#F4C6BA',
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
    width: 220,
  },
  activeCard: {
    backgroundColor: theme.colors.emergencySoft,
    borderColor: theme.colors.emergency,
  },
  pressed: {
    opacity: 0.9,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFE7E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeBadge: {
    backgroundColor: theme.colors.emergency,
  },
  badgeText: {
    color: theme.colors.text,
    fontSize: theme.typography.caption,
    fontWeight: '800',
  },
  tag: {
    color: theme.colors.emergency,
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    color: theme.colors.text,
    fontSize: theme.typography.subheading,
    fontWeight: '800',
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontSize: theme.typography.body,
    lineHeight: 22,
  },
});
