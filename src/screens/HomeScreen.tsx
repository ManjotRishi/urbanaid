import React from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {AppHeader} from '../components/AppHeader';
import {CategoryCard} from '../components/CategoryCard';
import {SafeAreaView} from '../components/SafeAreaView';
import {SectionHeader} from '../components/SectionHeader';
import {findCategoryById, quickAccessCategories} from '../data/categories';
import {TabKey} from '../types';
import {theme} from '../theme';

type HomeScreenProps = {
  onOpenTab: (tab: Extract<TabKey, 'emergency' | 'services'>) => void;
  onOpenQuickCategory: (
    categoryId: string,
    targetTab: Extract<TabKey, 'emergency' | 'services'>,
  ) => void;
};

export function HomeScreen({
  onOpenTab,
  onOpenQuickCategory,
}: HomeScreenProps) {
  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <View style={styles.heroOrbOne} />
          <View style={styles.heroOrbTwo} />
          <AppHeader
            eyebrow="UrbanAid"
            title="Find Help Near You"
            subtitle="Emergency roadside help, EV charging, mechanics, ambulance, and local service providers."
          />
        </View>

        <View style={styles.actionGrid}>
          <Pressable
            onPress={() => onOpenTab('emergency')}
            style={({pressed}) => [
              styles.largeActionCard,
              styles.emergencyAction,
              pressed && styles.pressed,
            ]}>
            <Text style={styles.largeActionTitle}>Emergency Help</Text>
            <Text style={styles.largeActionSubtitle}>
              Vehicle breakdown, accident, ambulance, crane, EV charging
            </Text>
          </Pressable>

          <Pressable
            onPress={() => onOpenTab('services')}
            style={({pressed}) => [
              styles.largeActionCard,
              styles.serviceAction,
              pressed && styles.pressed,
            ]}>
            <Text style={styles.largeActionTitle}>Local Services</Text>
            <Text style={styles.largeActionSubtitle}>
              Electrician, plumber, painter, labour, medicine, dhobi and more
            </Text>
          </Pressable>
        </View>

        <SectionHeader
          title="Quick categories"
          subtitle="Jump straight to the help you need most often."
        />

        <View style={styles.quickGrid}>
          {quickAccessCategories.map(item => {
            const category = findCategoryById(item.categoryId);

            if (!category) {
              return null;
            }

            return (
              <CategoryCard
                key={item.categoryId}
                badge={category.badge}
                title={category.label}
                subtitle={category.subtitle}
                tone={item.targetTab === 'emergency' ? 'emergency' : 'service'}
                onPress={() =>
                  onOpenQuickCategory(item.categoryId, item.targetTab)
                }
              />
            );
          })}
        </View>

        <View style={styles.helperCard}>
          <Text style={styles.helperTitle}>Main journey</Text>
          <Text style={styles.helperText}>
            Open the app, choose Emergency or Local Services, select a
            category, and call or WhatsApp the provider directly.
          </Text>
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
  heroCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  heroOrbOne: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#E8F3FF',
    right: -35,
    top: -50,
  },
  heroOrbTwo: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FFF1E9',
    right: 40,
    bottom: -45,
  },
  actionGrid: {
    gap: theme.spacing.md,
  },
  largeActionCard: {
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  emergencyAction: {
    backgroundColor: theme.colors.emergency,
  },
  serviceAction: {
    backgroundColor: theme.colors.trust,
  },
  largeActionTitle: {
    color: theme.colors.surface,
    fontSize: theme.typography.subheading,
    fontWeight: '800',
  },
  largeActionSubtitle: {
    color: '#FFF8F6',
    fontSize: theme.typography.body,
    lineHeight: 22,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.md,
  },
  helperCard: {
    backgroundColor: theme.colors.trustSoft,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  helperTitle: {
    color: theme.colors.trust,
    fontSize: theme.typography.subheading,
    fontWeight: '800',
  },
  helperText: {
    color: theme.colors.text,
    fontSize: theme.typography.body,
    lineHeight: 22,
  },
  pressed: {
    opacity: 0.9,
  },
});
