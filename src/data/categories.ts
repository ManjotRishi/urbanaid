import {QuickCategory, ServiceCategory} from '../types';

export const allServiceCategories: ServiceCategory[] = [
  {
    id: 'ev-help',
    label: 'EV Help',
    subtitle: 'Battery issue, charger support, roadside EV help',
    badge: 'EV',
    listingTypes: ['emergency'],
    tone: 'emergency',
  },
  {
    id: 'vehicle-breakdown',
    label: 'Vehicle Breakdown',
    subtitle: 'Quick roadside support for breakdown cases',
    badge: 'RD',
    listingTypes: ['emergency'],
    tone: 'emergency',
  },
  {
    id: 'accident-help',
    label: 'Accident Help',
    subtitle: 'Urgent help and nearby support teams',
    badge: 'AH',
    listingTypes: ['emergency'],
    tone: 'emergency',
  },
  {
    id: 'crane-towing',
    label: 'Crane / Towing',
    subtitle: 'Recovery vans and towing support nearby',
    badge: 'TW',
    listingTypes: ['emergency'],
    tone: 'emergency',
  },
  {
    id: 'ambulance',
    label: 'Ambulance',
    subtitle: 'Private ambulance and patient transport help',
    badge: 'AM',
    listingTypes: ['emergency'],
    tone: 'emergency',
  },
  {
    id: 'charging-help',
    label: 'EV Charging',
    subtitle: 'Charging point help and portable charging support',
    badge: 'CH',
    listingTypes: ['emergency'],
    tone: 'emergency',
  },
  {
    id: 'night-roadside',
    label: 'Night Roadside Help',
    subtitle: 'Late night help for urgent roadside issues',
    badge: 'NT',
    listingTypes: ['emergency'],
    tone: 'emergency',
  },
  {
    id: 'mechanic',
    label: 'Mechanic',
    subtitle: 'Bike, car, and local mechanic support',
    badge: 'MC',
    listingTypes: ['emergency', 'service'],
    tone: 'service',
  },
  {
    id: 'electrician',
    label: 'Electrician',
    subtitle: 'Wiring, repairs, fittings, and home service',
    badge: 'EL',
    listingTypes: ['service'],
    tone: 'service',
  },
  {
    id: 'plumber',
    label: 'Plumber',
    subtitle: 'Bathroom, kitchen, pipe leak, and fitting work',
    badge: 'PL',
    listingTypes: ['service'],
    tone: 'service',
  },
  {
    id: 'painter',
    label: 'Painter',
    subtitle: 'Wall paint, touch-up, and finish work',
    badge: 'PT',
    listingTypes: ['service'],
    tone: 'service',
  },
  {
    id: 'labour',
    label: 'Labour',
    subtitle: 'Daily labour, loading, and shifting support',
    badge: 'LB',
    listingTypes: ['service'],
    tone: 'service',
  },
  {
    id: 'carpenter',
    label: 'Carpenter',
    subtitle: 'Furniture repair, wood fitting, and setup',
    badge: 'CP',
    listingTypes: ['service'],
    tone: 'service',
  },
  {
    id: 'medicine-provider',
    label: 'Medicine Provider',
    subtitle: 'Nearby medicine delivery and pharmacy support',
    badge: 'MD',
    listingTypes: ['service'],
    tone: 'service',
  },
  {
    id: 'dhobi',
    label: 'Dhobi',
    subtitle: 'Laundry pickup and ironing service',
    badge: 'DH',
    listingTypes: ['service'],
    tone: 'service',
  },
  {
    id: 'milkman',
    label: 'Milkman',
    subtitle: 'Daily milk supply and local delivery',
    badge: 'MK',
    listingTypes: ['service'],
    tone: 'service',
  },
  {
    id: 'driver',
    label: 'Driver',
    subtitle: 'Personal, local, and outstation drivers',
    badge: 'DR',
    listingTypes: ['service'],
    tone: 'service',
  },
  {
    id: 'cleaner',
    label: 'Cleaner',
    subtitle: 'Home, office, and deep cleaning help',
    badge: 'CL',
    listingTypes: ['service'],
    tone: 'service',
  },
  {
    id: 'ac-repair',
    label: 'AC Repair',
    subtitle: 'Cooling service, repair, and maintenance',
    badge: 'AC',
    listingTypes: ['service'],
    tone: 'service',
  },
  {
    id: 'mobile-repair',
    label: 'Mobile Repair',
    subtitle: 'Phone repair, screen replacement, and setup',
    badge: 'MB',
    listingTypes: ['service'],
    tone: 'service',
  },
  {
    id: 'home-repair',
    label: 'Home Repair',
    subtitle: 'Small fix work for home and fittings',
    badge: 'HM',
    listingTypes: ['service'],
    tone: 'service',
  },
  {
    id: 'other-services',
    label: 'Other Services',
    subtitle: 'Any other nearby local service provider',
    badge: 'OT',
    listingTypes: ['service'],
    tone: 'service',
  },
];

export const emergencyCategories = allServiceCategories.filter(category =>
  category.listingTypes.includes('emergency'),
);

export const localServiceCategories = allServiceCategories.filter(category =>
  category.listingTypes.includes('service'),
);

export const quickAccessCategories: QuickCategory[] = [
  {categoryId: 'ev-help', targetTab: 'emergency'},
  {categoryId: 'crane-towing', targetTab: 'emergency'},
  {categoryId: 'ambulance', targetTab: 'emergency'},
  {categoryId: 'mechanic', targetTab: 'emergency'},
  {categoryId: 'electrician', targetTab: 'services'},
  {categoryId: 'plumber', targetTab: 'services'},
  {categoryId: 'medicine-provider', targetTab: 'services'},
  {categoryId: 'labour', targetTab: 'services'},
];

export const supportedCities = [
  'Delhi',
  'Chandigarh',
  'Mumbai',
  'Pune',
  'Jaipur',
  'Ludhiana',
  'Gurugram',
  'Noida',
];

export const areasByCity: Record<string, string[]> = {
  Delhi: ['Dwarka', 'Rohini', 'Laxmi Nagar', 'Karol Bagh'],
  Chandigarh: ['Sector 22', 'Sector 35', 'Manimajra', 'Industrial Area'],
  Mumbai: ['Andheri', 'Borivali', 'Powai', 'Dadar'],
  Pune: ['Baner', 'Wakad', 'Kothrud', 'Hadapsar'],
  Jaipur: ['Vaishali Nagar', 'Malviya Nagar', 'Mansarovar', 'Jagatpura'],
  Ludhiana: ['Model Town', 'Dugri', 'Civil Lines', 'Pakhowal Road'],
  Gurugram: ['Sector 14', 'Sector 29', 'Sohna Road', 'DLF Phase 3'],
  Noida: ['Sector 18', 'Sector 62', 'Sector 76', 'Noida Extension'],
};

export function findCategoryById(categoryId: string) {
  return allServiceCategories.find(category => category.id === categoryId);
}
