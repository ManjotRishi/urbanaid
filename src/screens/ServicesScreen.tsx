import React, {useEffect, useMemo, useState} from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {AppHeader} from '../components/AppHeader';
import {EmptyState} from '../components/EmptyState';
import {SafeAreaView} from '../components/SafeAreaView';
import {SearchBar} from '../components/SearchBar';
import {SectionHeader} from '../components/SectionHeader';
import {ServiceProviderCard} from '../components/ServiceProviderCard';
import {localServiceCategories, supportedCities} from '../data/categories';
import {useProviderStore} from '../services/ProviderStore';
import {
  filterProviders,
  getAreasForCity,
  getProvidersByListing,
} from '../services/providerService';
import {theme} from '../theme';

type ServicesScreenProps = {
  preselectedCategoryId?: string;
};

function FilterChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.filterChip,
        active && styles.filterChipActive,
        pressed && styles.pressed,
      ]}>
      <Text style={[styles.filterChipText, active && styles.filterChipTextActive]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function ServicesScreen({
  preselectedCategoryId,
}: ServicesScreenProps) {
  const {publishedServices} = useProviderStore();
  const [query, setQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState(
    preselectedCategoryId ?? 'all',
  );
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedArea, setSelectedArea] = useState('all');

  useEffect(() => {
    if (preselectedCategoryId) {
      setSelectedCategoryId(preselectedCategoryId);
    }
  }, [preselectedCategoryId]);

  useEffect(() => {
    const availableAreas = getAreasForCity(selectedCity);

    if (selectedArea !== 'all' && !availableAreas.includes(selectedArea)) {
      setSelectedArea('all');
    }
  }, [selectedArea, selectedCity]);

  const providers = useMemo(() => {
    const localProviders = getProvidersByListing('service', publishedServices);

    return filterProviders(localProviders, {
      query,
      categoryId: selectedCategoryId,
      city: selectedCity,
      area: selectedArea,
    });
  }, [publishedServices, query, selectedCategoryId, selectedCity, selectedArea]);

  const areas = getAreasForCity(selectedCity);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <AppHeader
            eyebrow="Local Services"
            title="Find trusted local providers"
            subtitle="Search by service, area, city, or provider name."
          />
        </View>

        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Search service, area, or provider"
        />

        <View style={styles.filterBlock}>
          <SectionHeader title="Filter by city" />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterRow}>
            <FilterChip
              label="All Cities"
              active={selectedCity === 'all'}
              onPress={() => setSelectedCity('all')}
            />
            {supportedCities.map(city => (
              <FilterChip
                key={city}
                label={city}
                active={selectedCity === city}
                onPress={() => setSelectedCity(city)}
              />
            ))}
          </ScrollView>
        </View>

        <View style={styles.filterBlock}>
          <SectionHeader title="Filter by area" />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterRow}>
            <FilterChip
              label="All Areas"
              active={selectedArea === 'all'}
              onPress={() => setSelectedArea('all')}
            />
            {areas.map(area => (
              <FilterChip
                key={area}
                label={area}
                active={selectedArea === area}
                onPress={() => setSelectedArea(area)}
              />
            ))}
          </ScrollView>
        </View>

        <View style={styles.filterBlock}>
          <SectionHeader title="Filter by category" />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterRow}>
            <FilterChip
              label="All Categories"
              active={selectedCategoryId === 'all'}
              onPress={() => setSelectedCategoryId('all')}
            />
            {localServiceCategories.map(category => (
              <FilterChip
                key={category.id}
                label={category.label}
                active={selectedCategoryId === category.id}
                onPress={() => setSelectedCategoryId(category.id)}
              />
            ))}
          </ScrollView>
        </View>

        <View style={styles.resultsHeader}>
          <Text style={styles.resultsTitle}>Provider listings</Text>
          <Text style={styles.resultsCount}>{providers.length} found</Text>
        </View>

        <View style={styles.cardList}>
          {providers.length ? (
            providers.map(provider => (
              <ServiceProviderCard key={provider.id} provider={provider} />
            ))
          ) : (
            <EmptyState
              title="No providers found"
              subtitle="Try another city, area, category, or a shorter search phrase."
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
    backgroundColor: theme.colors.serviceSoft,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.xl,
    borderWidth: 1,
    borderColor: '#B8E3D4',
  },
  filterBlock: {
    gap: theme.spacing.sm,
  },
  filterRow: {
    gap: theme.spacing.sm,
    paddingRight: theme.spacing.sm,
  },
  filterChip: {
    minHeight: 38,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterChipActive: {
    backgroundColor: theme.colors.trust,
    borderColor: theme.colors.trust,
  },
  filterChipText: {
    color: theme.colors.text,
    fontSize: 13,
    fontWeight: '700',
  },
  filterChipTextActive: {
    color: theme.colors.surface,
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
    color: theme.colors.service,
    fontSize: theme.typography.caption,
    fontWeight: '700',
  },
  cardList: {
    gap: theme.spacing.md,
  },
  pressed: {
    opacity: 0.9,
  },
});
