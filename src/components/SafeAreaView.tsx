import React from 'react';
import {
  SafeAreaView as RNSafeAreaView,
  SafeAreaViewProps,
} from 'react-native-safe-area-context';

export function SafeAreaView(props: SafeAreaViewProps) {
  return <RNSafeAreaView {...props} />;
}
