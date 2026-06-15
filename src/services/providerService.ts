import {allServiceCategories, areasByCity, findCategoryById} from '../data/categories';
import {emergencyServices} from '../data/emergencyServices';
import {localServices} from '../data/localServices';
import {ListingType, ServiceFormValues, ServiceProvider} from '../types';

type ProviderFilters = {
  query?: string;
  categoryId?: string;
  city?: string;
  area?: string;
};

const mockProviders = [...emergencyServices, ...localServices];

function normalizeValue(value: string) {
  return value.trim().toLowerCase();
}

export function getProvidersByListing(
  listingType: ListingType,
  publishedServices: ServiceProvider[] = [],
) {
  return [...publishedServices, ...mockProviders].filter(provider =>
    provider.listingTypes.includes(listingType),
  );
}

export function filterProviders(
  providers: ServiceProvider[],
  filters: ProviderFilters,
) {
  const query = normalizeValue(filters.query ?? '');
  const categoryId = filters.categoryId ?? 'all';
  const city = filters.city ?? 'all';
  const area = filters.area ?? 'all';

  return providers.filter(provider => {
    const matchesQuery =
      query.length === 0 ||
      [
        provider.name,
        provider.categoryLabel,
        provider.city,
        provider.area,
        provider.description,
      ].some(field => normalizeValue(field).includes(query));

    const matchesCategory =
      categoryId === 'all' || provider.categoryId === categoryId;
    const matchesCity = city === 'all' || provider.city === city;
    const matchesArea = area === 'all' || provider.area === area;

    return matchesQuery && matchesCategory && matchesCity && matchesArea;
  });
}

export function getAreasForCity(city: string) {
  if (!city || city === 'all') {
    return [];
  }

  return areasByCity[city] ?? [];
}

export function buildProviderFromForm(
  values: ServiceFormValues,
): ServiceProvider {
  const category = findCategoryById(values.serviceCategory);
  const phone = values.mobileNumber.replace(/\D/g, '');
  const whatsapp = values.whatsappNumber.replace(/\D/g, '') || phone;
  const baseListings = category?.listingTypes ?? ['service'];
  const listingTypes = values.isEmergency
    ? Array.from(new Set<ListingType>([...baseListings, 'emergency']))
    : baseListings;

  return {
    id: `published-${Date.now()}`,
    name: values.fullName.trim(),
    categoryId: values.serviceCategory,
    categoryLabel: category?.label ?? values.serviceCategory,
    listingTypes,
    city: values.city.trim(),
    area: values.area.trim(),
    phone,
    whatsappNumber: whatsapp,
    email: values.email.trim() || undefined,
    available247: values.available247,
    distance: 'New listing',
    description: values.shortDescription.trim(),
    experience: values.experience.trim() || undefined,
    priceStartingFrom: values.priceStartingFrom.trim() || undefined,
    address: values.address.trim() || undefined,
  };
}

export function getCategoryLabel(categoryId: string) {
  return findCategoryById(categoryId)?.label ?? categoryId;
}

export function getCategoryOptionsForPublishing() {
  return allServiceCategories;
}
