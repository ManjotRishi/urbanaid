import React, {useEffect, useMemo, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {AppHeader} from '../components/AppHeader';
import {EmergencyCard} from '../components/EmergencyCard';
import {EmptyState} from '../components/EmptyState';
import {SafeAreaView} from '../components/SafeAreaView';
import {SearchBar} from '../components/SearchBar';
import {SectionHeader} from '../components/SectionHeader';
import {ServiceProviderCard} from '../components/ServiceProviderCard';
import {emergencyCategories} from '../data/categories';
import {useProviderStore} from '../services/ProviderStore';
import {filterProviders, getProvidersByListing} from '../services/providerService';
import {theme} from '../theme';

type EmergencyScreenProps = {
  preselectedCategoryId?: string;
};

export function EmergencyScreen({
  preselectedCategoryId,
}: EmergencyScreenProps) {
  const {publishedServices} = useProviderStore();
  const [selectedCategoryId, setSelectedCategoryId] = useState(
    preselectedCategoryId ?? 'all',
  );
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (preselectedCategoryId) {
      setSelectedCategoryId(preselectedCategoryId);
    }
  }, [preselectedCategoryId]);

  const providers = useMemo(() => {
    const emergencyProviders = getProvidersByListing(
      'emergency',
      publishedServices,
    );

    return filterProviders(emergencyProviders, {
      query,
      categoryId: selectedCategoryId,
    });
  }, [publishedServices, query, selectedCategoryId]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <AppHeader
            eyebrow="Emergency"
            title="Find urgent help fast"
            subtitle="Choose the emergency type and reach nearby providers quickly."
          />
        </View>

        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Search emergency help, area, or provider"
        />

        <SectionHeader
          title="Emergency categories"
          subtitle="Roadside help, ambulance, towing, EV charging, and night support."
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryRow}>
          <EmergencyCard
            badge="ALL"
            title="All urgent help"
            subtitle="See every emergency provider near the selected area."
            active={selectedCategoryId === 'all'}
            onPress={() => setSelectedCategoryId('all')}
          />
          {emergencyCategories.map(category => (
            <EmergencyCard
              key={category.id}
              badge={category.badge}
              title={category.label}
              subtitle={category.subtitle}
              active={selectedCategoryId === category.id}
              onPress={() => setSelectedCategoryId(category.id)}
            />
          ))}
        </ScrollView>

        <View style={styles.resultsHeader}>
          <Text style={styles.resultsTitle}>Nearby providers</Text>
          <Text style={styles.resultsCount}>{providers.length} found</Text>
        </View>

        <View style={styles.cardList}>
          {providers.length ? (
            providers.map(provider => (
              <ServiceProviderCard key={provider.id} provider={provider} />
            ))
          ) : (
            <EmptyState
              title="No emergency providers found"
              subtitle="Try another emergency type or search nearby city and area names."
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
    backgroundColor: theme.colors.emergencySoft,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.xl,
    borderWidth: 1,
    borderColor: '#F6C5B7',
  },
  categoryRow: {
    gap: theme.spacing.md,
    paddingRight: theme.spacing.sm,
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resultsTitle: {
    color: theme.colors.text,
    fontSize: theme.typography.subheading,
    fontWeight: '800',
  },
  resultsCount: {
    color: theme.colors.emergency,
    fontSize: theme.typography.caption,
    fontWeight: '700',
  },
  cardList: {
    gap: theme.spacing.md,
  },
});
