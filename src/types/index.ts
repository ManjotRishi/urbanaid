export type ListingType = 'emergency' | 'service';

export type TabKey =
  | 'home'
  | 'emergency'
  | 'services'
  | 'add-service'
  | 'profile';

export type CategoryTone = 'emergency' | 'service' | 'neutral';

export type ServiceCategory = {
  id: string;
  label: string;
  subtitle: string;
  badge: string;
  listingTypes: ListingType[];
  tone: CategoryTone;
};

export type QuickCategory = {
  categoryId: string;
  targetTab: Extract<TabKey, 'emergency' | 'services'>;
};

export type ServiceProvider = {
  id: string;
  name: string;
  categoryId: string;
  categoryLabel: string;
  listingTypes: ListingType[];
  city: string;
  area: string;
  phone: string;
  whatsappNumber?: string;
  email?: string;
  available247: boolean;
  distance: string;
  description: string;
  experience?: string;
  priceStartingFrom?: string;
  address?: string;
};

export type UserProfile = {
  name: string;
  mobile: string;
  city: string;
};

export type ServiceFormValues = {
  fullName: string;
  serviceCategory: string;
  city: string;
  area: string;
  mobileNumber: string;
  shortDescription: string;
  whatsappNumber: string;
  email: string;
  available247: boolean;
  isEmergency: boolean;
  experience: string;
  priceStartingFrom: string;
  address: string;
};

export type ServiceFormErrors = Partial<Record<keyof ServiceFormValues, string>>;
