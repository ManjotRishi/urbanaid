import React, {createContext, useContext, useMemo, useState} from 'react';
import {buildProviderFromForm} from './providerService';
import {ServiceFormValues, ServiceProvider, UserProfile} from '../types';

type ProviderStoreValue = {
  profile: UserProfile;
  publishedServices: ServiceProvider[];
  addService: (values: ServiceFormValues) => void;
};

const defaultProfile: UserProfile = {
  name: 'Aman Verma',
  mobile: '9876543210',
  city: 'Delhi',
};

const ProviderStoreContext = createContext<ProviderStoreValue | undefined>(
  undefined,
);

export function ProviderStoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [publishedServices, setPublishedServices] = useState<ServiceProvider[]>(
    [],
  );

  const value = useMemo(
    () => ({
      profile: defaultProfile,
      publishedServices,
      addService: (formValues: ServiceFormValues) => {
        const nextProvider = buildProviderFromForm(formValues);

        setPublishedServices(currentServices => [
          nextProvider,
          ...currentServices,
        ]);
      },
    }),
    [publishedServices],
  );

  return (
    <ProviderStoreContext.Provider value={value}>
      {children}
    </ProviderStoreContext.Provider>
  );
}

export function useProviderStore() {
  const context = useContext(ProviderStoreContext);

  if (!context) {
    throw new Error('useProviderStore must be used inside ProviderStoreProvider');
  }

  return context;
}
