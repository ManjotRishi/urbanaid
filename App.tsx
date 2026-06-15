import React from 'react';
import {StatusBar} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {AppNavigator} from './src/navigation/AppNavigator';
import {ProviderStoreProvider} from './src/services/ProviderStore';
import {theme} from './src/theme';

function App() {
  return (
    <SafeAreaProvider>
      <ProviderStoreProvider>
        <StatusBar
          backgroundColor={theme.colors.background}
          barStyle="dark-content"
        />
        <AppNavigator />
      </ProviderStoreProvider>
    </SafeAreaProvider>
  );
}

export default App;
