import React, {useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {AddServiceScreen} from '../screens/AddServiceScreen';
import {EmergencyScreen} from '../screens/EmergencyScreen';
import {HomeScreen} from '../screens/HomeScreen';
import {ProfileScreen} from '../screens/ProfileScreen';
import {ServicesScreen} from '../screens/ServicesScreen';
import {TabKey} from '../types';
import {theme} from '../theme';

const tabs: {key: TabKey; label: string; shortLabel: string}[] = [
  {key: 'home', label: 'Home', shortLabel: 'HM'},
  {key: 'emergency', label: 'Emergency', shortLabel: 'EM'},
  {key: 'services', label: 'Services', shortLabel: 'SV'},
  {key: 'add-service', label: 'Add Service', shortLabel: 'AD'},
  {key: 'profile', label: 'Profile', shortLabel: 'PR'},
];

export function AppNavigator() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [selectedEmergencyCategoryId, setSelectedEmergencyCategoryId] =
    useState<string | undefined>();
  const [selectedServiceCategoryId, setSelectedServiceCategoryId] =
    useState<string | undefined>();

  const openQuickCategory = (
    categoryId: string,
    targetTab: Extract<TabKey, 'emergency' | 'services'>,
  ) => {
    if (targetTab === 'emergency') {
      setSelectedEmergencyCategoryId(categoryId);
    } else {
      setSelectedServiceCategoryId(categoryId);
    }

    setActiveTab(targetTab);
  };

  return (
    <View style={styles.container}>
      <View style={styles.screenContainer}>
        {activeTab === 'home' ? (
          <HomeScreen
            onOpenTab={setActiveTab}
            onOpenQuickCategory={openQuickCategory}
          />
        ) : null}

        {activeTab === 'emergency' ? (
          <EmergencyScreen preselectedCategoryId={selectedEmergencyCategoryId} />
        ) : null}

        {activeTab === 'services' ? (
          <ServicesScreen preselectedCategoryId={selectedServiceCategoryId} />
        ) : null}

        {activeTab === 'add-service' ? (
          <AddServiceScreen onPublished={() => setActiveTab('profile')} />
        ) : null}

        {activeTab === 'profile' ? (
          <ProfileScreen onOpenAddService={() => setActiveTab('add-service')} />
        ) : null}
      </View>

      <View style={[styles.tabBar, {paddingBottom: Math.max(insets.bottom, 12)}]}>
        {tabs.map(tab => {
          const active = tab.key === activeTab;

          return (
            <Pressable
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              style={({pressed}) => [
                styles.tabItem,
                active && styles.tabItemActive,
                pressed && styles.pressed,
              ]}>
              <Text style={[styles.tabBadge, active && styles.tabBadgeActive]}>
                {tab.shortLabel}
              </Text>
              <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  screenContainer: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: 12,
    paddingHorizontal: 10,
    gap: 8,
  },
  tabItem: {
    flex: 1,
    borderRadius: theme.radius.md,
    paddingVertical: 10,
    paddingHorizontal: 4,
    alignItems: 'center',
    gap: 6,
  },
  tabItemActive: {
    backgroundColor: theme.colors.trustSoft,
  },
  tabBadge: {
    color: theme.colors.textMuted,
    fontSize: 11,
    fontWeight: '800',
  },
  tabBadgeActive: {
    color: theme.colors.trust,
  },
  tabLabel: {
    color: theme.colors.textMuted,
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
  },
  tabLabelActive: {
    color: theme.colors.text,
  },
  pressed: {
    opacity: 0.9,
  },
});
