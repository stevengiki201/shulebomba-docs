import { useSyncExternalStore } from 'react';
import { Dimensions, Platform } from 'react-native';

function subscribe(callback: () => void) {
  if (Platform.OS !== 'web' || typeof window === 'undefined') {
    const subscription = Dimensions.addEventListener('change', callback);
    return () => subscription.remove();
  }

  window.addEventListener('resize', callback);
  return () => window.removeEventListener('resize', callback);
}

function getSnapshot() {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    return window.innerWidth;
  }

  return Dimensions.get('window').width;
}

function getServerSnapshot() {
  return 0;
}

export function useWindowWidth() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
