import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {AppHeader} from '../components/AppHeader';
import {BigButton} from '../components/BigButton';
import {EmptyState} from '../components/EmptyState';
import {SafeAreaView} from '../components/SafeAreaView';
import {SectionHeader} from '../components/SectionHeader';
import {ServiceProviderCard} from '../components/ServiceProviderCard';
import {useProviderStore} from '../services/ProviderStore';
import {theme} from '../theme';

type ProfileScreenProps = {
  onOpenAddService: () => void;
};

export function ProfileScreen({onOpenAddService}: ProfileScreenProps) {
  const {profile, publishedServices} = useProviderStore();

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <AppHeader
            eyebrow="Profile"
            title={profile.name}
            subtitle={`${profile.mobile}  |  ${profile.city}`}
          />
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>My Published Services</Text>
            <Text style={styles.infoValue}>{publishedServices.length}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Language</Text>
            <Text style={styles.infoValueSmall}>English / Hindi</Text>
          </View>
        </View>

        <View style={styles.actionsCard}>
          <BigButton
            label="Edit Profile"
            onPress={() => {}}
            variant="ghost"
            style={styles.actionButton}
          />
          <BigButton
            label="Add Service"
            onPress={onOpenAddService}
            variant="secondary"
            style={styles.actionButton}
          />
        </View>

        <SectionHeader
          title="My Published Services"
          subtitle="Services added from this device appear here."
        />

        <View style={styles.cardList}>
          {publishedServices.length ? (
            publishedServices.map(provider => (
              <ServiceProviderCard key={provider.id} provider={provider} />
            ))
          ) : (
            <EmptyState
              title="No services published yet"
              subtitle="Add your service details so users can reach you directly."
              actionLabel="Add Service"
              onAction={onOpenAddService}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.lg,
    gap: theme.spacing.lg,
  },
  hero: {
    backgroundColor: theme.colors.trustSoft,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.xl,
    borderWidth: 1,
    borderColor: '#CADDFB',
  },
  infoRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  infoCard: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  infoLabel: {
    color: theme.colors.textMuted,
    fontSize: theme.typography.caption,
    fontWeight: '700',
  },
  infoValue: {
    color: theme.colors.text,
    fontSize: 28,
    fontWeight: '800',
  },
  infoValueSmall: {
    color: theme.colors.text,
    fontSize: theme.typography.subheading,
    fontWeight: '700',
  },
  actionsCard: {
    gap: theme.spacing.md,
  },
  actionButton: {
    alignSelf: 'stretch',
  },
  cardList: {
    gap: theme.spacing.md,
  },
});
