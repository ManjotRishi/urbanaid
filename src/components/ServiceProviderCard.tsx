import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {ServiceProvider} from '../types';
import {theme} from '../theme';
import {BigButton} from './BigButton';
import {callNumber, openWhatsApp, sendEmail} from '../utils/contact';

type ServiceProviderCardProps = {
  provider: ServiceProvider;
};

export function ServiceProviderCard({provider}: ServiceProviderCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.titleBlock}>
          <Text style={styles.name}>{provider.name}</Text>
          <Text style={styles.category}>{provider.categoryLabel}</Text>
        </View>
        <View
          style={[
            styles.statusPill,
            provider.available247 ? styles.statusOpen : styles.statusLimited,
          ]}>
          <Text
            style={[
              styles.statusText,
              provider.available247 ? styles.statusOpenText : styles.statusLimitedText,
            ]}>
            {provider.available247 ? '24/7' : 'Working hours'}
          </Text>
        </View>
      </View>

      <Text style={styles.description}>{provider.description}</Text>

      <View style={styles.metaGrid}>
        <Text style={styles.metaText}>
          {provider.city}, {provider.area}
        </Text>
        <Text style={styles.metaText}>{provider.distance}</Text>
        <Text style={styles.metaText}>Phone: {provider.phone}</Text>
        {provider.experience ? (
          <Text style={styles.metaText}>Experience: {provider.experience}</Text>
        ) : null}
        {provider.priceStartingFrom ? (
          <Text style={styles.metaText}>{provider.priceStartingFrom}</Text>
        ) : null}
      </View>

      <View style={styles.actionsRow}>
        <BigButton
          label="Call Now"
          onPress={() => {
            callNumber(provider.phone);
          }}
          variant="danger"
          size="small"
          style={styles.actionButton}
        />
        <BigButton
          label="WhatsApp"
          onPress={() => {
            openWhatsApp(provider.whatsappNumber ?? provider.phone);
          }}
          variant="secondary"
          size="small"
          style={styles.actionButton}
        />
        {provider.email ? (
          <BigButton
            label="Email"
            onPress={() => {
              sendEmail(provider.email as string);
            }}
            variant="ghost"
            size="small"
            style={styles.actionButton}
          />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    shadowColor: theme.colors.shadow,
    shadowOpacity: 0.08,
    shadowOffset: {width: 0, height: 6},
    shadowRadius: 14,
    elevation: 2,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  titleBlock: {
    flex: 1,
    gap: 3,
  },
  name: {
    color: theme.colors.text,
    fontSize: theme.typography.subheading,
    fontWeight: '800',
  },
  category: {
    color: theme.colors.trust,
    fontSize: theme.typography.caption,
    fontWeight: '700',
  },
  statusPill: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 8,
    alignSelf: 'flex-start',
  },
  statusOpen: {
    backgroundColor: theme.colors.serviceSoft,
  },
  statusLimited: {
    backgroundColor: '#FFF4DD',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '800',
  },
  statusOpenText: {
    color: theme.colors.service,
  },
  statusLimitedText: {
    color: theme.colors.warning,
  },
  description: {
    color: theme.colors.textMuted,
    fontSize: theme.typography.body,
    lineHeight: 22,
  },
  metaGrid: {
    gap: 6,
  },
  metaText: {
    color: theme.colors.text,
    fontSize: theme.typography.caption,
    fontWeight: '600',
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  actionButton: {
    flexGrow: 1,
  },
});
