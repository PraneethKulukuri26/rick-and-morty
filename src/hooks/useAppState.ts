import { useEffect, useRef, useState } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import NetInfo from '@react-native-community/netinfo';

export const useAppState = () => {
  const appState = useRef(AppState.currentState);
  const [appStateVisible, setAppStateVisible] = useState(appState.current);
  const [shouldRefresh, setShouldRefresh] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const lastBackgroundTime = useRef<number>(0);

  useEffect(() => {
    // 1. App State Listener
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        // App came to foreground
        const timeInBackground = Date.now() - lastBackgroundTime.current;
        const FIVE_MINUTES = 5 * 60 * 1000;
        
        if (lastBackgroundTime.current > 0 && timeInBackground > FIVE_MINUTES) {
          console.log('App in background for > 5 mins, triggering refresh');
          setShouldRefresh(true);
        }
      }

      if (nextAppState.match(/inactive|background/)) {
        lastBackgroundTime.current = Date.now();
      }

      appState.current = nextAppState;
      setAppStateVisible(appState.current);
    });

    // 2. NetInfo Listener
    const unsubscribeNet = NetInfo.addEventListener(state => {
      setIsOffline(!state.isConnected);
    });

    return () => {
      subscription.remove();
      unsubscribeNet();
    };
  }, []);

  const resetRefresh = () => setShouldRefresh(false);

  return { 
    appState: appStateVisible, 
    shouldRefresh, 
    resetRefresh,
    isOffline 
  };
};
