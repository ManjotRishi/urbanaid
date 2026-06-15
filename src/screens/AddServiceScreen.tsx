import React, {useMemo, useState} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {AppHeader} from '../components/AppHeader';
import {BigButton} from '../components/BigButton';
import {FormInput} from '../components/FormInput';
import {SafeAreaView} from '../components/SafeAreaView';
import {SectionHeader} from '../components/SectionHeader';
import {
  allServiceCategories,
  supportedCities,
} from '../data/categories';
import {useProviderStore} from '../services/ProviderStore';
import {getAreasForCity} from '../services/providerService';
import {theme} from '../theme';
import {ServiceFormErrors} from '../types';
import {
  createInitialServiceFormValues,
  validateServiceForm,
} from '../utils/validation';

type AddServiceScreenProps = {
  onPublished: () => void;
};

function ToggleChip({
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
        styles.toggleChip,
        active && styles.toggleChipActive,
        pressed && styles.pressed,
      ]}>
      <Text style={[styles.toggleChipText, active && styles.toggleChipTextActive]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function AddServiceScreen({onPublished}: AddServiceScreenProps) {
  const {addService} = useProviderStore();
  const [formValues, setFormValues] = useState(createInitialServiceFormValues);
  const [errors, setErrors] = useState<ServiceFormErrors>({});
  const [successMessage, setSuccessMessage] = useState('');

  const areaSuggestions = useMemo(
    () => getAreasForCity(formValues.city),
    [formValues.city],
  );

  const updateField = <Key extends keyof typeof formValues>(
    field: Key,
    value: (typeof formValues)[Key],
  ) => {
    setFormValues(currentValues => ({
      ...currentValues,
      [field]: value,
    }));

    setErrors(currentErrors => ({
      ...currentErrors,
      [field]: undefined,
    }));
  };

  const onSubmit = () => {
    const nextErrors = validateServiceForm(formValues);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSuccessMessage('');
      return;
    }

    addService(formValues);
    setFormValues(createInitialServiceFormValues());
    setErrors({});
    setSuccessMessage('Your service has been published.');
    onPublished();
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}>
          <View style={styles.hero}>
            <AppHeader
              eyebrow="Add Service"
              title="Add Your Service"
              subtitle="Publish your work details so nearby users can contact you quickly."
            />
          </View>

          {successMessage ? (
            <View style={styles.successBanner}>
              <Text style={styles.successText}>{successMessage}</Text>
            </View>
          ) : null}

          <View style={styles.formCard}>
            <SectionHeader
              title="Required details"
              subtitle="These details are needed to show your service in the app."
            />

            <FormInput
              label="Full Name"
              value={formValues.fullName}
              onChangeText={value => updateField('fullName', value)}
              placeholder="Enter your full name"
              error={errors.fullName}
            />

            <View style={styles.selectionGroup}>
              <Text style={styles.selectionLabel}>Service Category</Text>
              <View style={styles.chipWrap}>
                {allServiceCategories.map(category => (
                  <ToggleChip
                    key={category.id}
                    label={category.label}
                    active={formValues.serviceCategory === category.id}
                    onPress={() => updateField('serviceCategory', category.id)}
                  />
                ))}
              </View>
              {errors.serviceCategory ? (
                <Text style={styles.errorText}>{errors.serviceCategory}</Text>
              ) : null}
            </View>

            <View style={styles.selectionGroup}>
              <Text style={styles.selectionLabel}>City</Text>
              <View style={styles.chipWrap}>
                {supportedCities.map(city => (
                  <ToggleChip
                    key={city}
                    label={city}
                    active={formValues.city === city}
                    onPress={() => updateField('city', city)}
                  />
                ))}
              </View>
              {errors.city ? (
                <Text style={styles.errorText}>{errors.city}</Text>
              ) : null}
            </View>

            {areaSuggestions.length ? (
              <View style={styles.selectionGroup}>
                <Text style={styles.selectionLabel}>Area Suggestions</Text>
                <View style={styles.chipWrap}>
                  {areaSuggestions.map(area => (
                    <ToggleChip
                      key={area}
                      label={area}
                      active={formValues.area === area}
                      onPress={() => updateField('area', area)}
                    />
                  ))}
                </View>
              </View>
            ) : null}

            <FormInput
              label="Area"
              value={formValues.area}
              onChangeText={value => updateField('area', value)}
              placeholder="Enter area or locality"
              error={errors.area}
            />

            <FormInput
              label="Mobile Number"
              value={formValues.mobileNumber}
              onChangeText={value => updateField('mobileNumber', value)}
              placeholder="Enter mobile number"
              keyboardType="phone-pad"
              error={errors.mobileNumber}
            />

            <FormInput
              label="Short Description"
              value={formValues.shortDescription}
              onChangeText={value => updateField('shortDescription', value)}
              placeholder="Explain your work in a few words"
              multiline
              error={errors.shortDescription}
            />

            <SectionHeader
              title="Optional details"
              subtitle="These fields help users know more before they call."
            />

            <FormInput
              label="WhatsApp Number"
              value={formValues.whatsappNumber}
              onChangeText={value => updateField('whatsappNumber', value)}
              placeholder="Enter WhatsApp number"
              keyboardType="phone-pad"
              error={errors.whatsappNumber}
            />

            <FormInput
              label="Email"
              value={formValues.email}
              onChangeText={value => updateField('email', value)}
              placeholder="Enter email address"
              keyboardType="email-address"
              error={errors.email}
            />

            <FormInput
              label="Experience"
              value={formValues.experience}
              onChangeText={value => updateField('experience', value)}
              placeholder="Example: 5 years"
            />

            <FormInput
              label="Price starting from"
              value={formValues.priceStartingFrom}
              onChangeText={value => updateField('priceStartingFrom', value)}
              placeholder="Example: Starts at Rs 299"
            />

            <FormInput
              label="Address"
              value={formValues.address}
              onChangeText={value => updateField('address', value)}
              placeholder="Enter shop or service address"
            />

            <View style={styles.selectionGroup}>
              <Text style={styles.selectionLabel}>Available 24/7</Text>
              <View style={styles.booleanRow}>
                <ToggleChip
                  label="Yes"
                  active={formValues.available247}
                  onPress={() => updateField('available247', true)}
                />
                <ToggleChip
                  label="No"
                  active={!formValues.available247}
                  onPress={() => updateField('available247', false)}
                />
              </View>
            </View>

            <View style={styles.selectionGroup}>
              <Text style={styles.selectionLabel}>Emergency Service</Text>
              <View style={styles.booleanRow}>
                <ToggleChip
                  label="Yes"
                  active={formValues.isEmergency}
                  onPress={() => updateField('isEmergency', true)}
                />
                <ToggleChip
                  label="No"
                  active={!formValues.isEmergency}
                  onPress={() => updateField('isEmergency', false)}
                />
              </View>
            </View>

            <BigButton label="Add Service" onPress={onSubmit} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.xl,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  successBanner: {
    backgroundColor: theme.colors.serviceSoft,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: '#B8E3D4',
    padding: theme.spacing.md,
  },
  successText: {
    color: theme.colors.service,
    fontSize: theme.typography.body,
    fontWeight: '700',
  },
  formCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    gap: theme.spacing.lg,
  },
  selectionGroup: {
    gap: theme.spacing.sm,
  },
  selectionLabel: {
    color: theme.colors.text,
    fontSize: theme.typography.caption,
    fontWeight: '700',
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  booleanRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  toggleChip: {
    minHeight: 38,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: theme.colors.surfaceMuted,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleChipActive: {
    backgroundColor: theme.colors.trust,
    borderColor: theme.colors.trust,
  },
  toggleChipText: {
    color: theme.colors.text,
    fontSize: 13,
    fontWeight: '700',
  },
  toggleChipTextActive: {
    color: theme.colors.surface,
  },
  errorText: {
    color: theme.colors.emergency,
    fontSize: 12,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.9,
  },
});
