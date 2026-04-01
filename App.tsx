import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './src/store/store';
import AppNavigator from './src/navigation/AppNavigator';

const DarkTheme = {
  dark: true,
  colors: {
    primary: '#fff',
    background: '#202329',
    card: '#202329',
    text: '#fff',
    border: '#3c3e44',
    notification: '#d63d2e',
  },
  fonts: {
    regular: { fontFamily: 'System', fontWeight: ('400' as any) },
    medium: { fontFamily: 'System', fontWeight: ('500' as any) },
    bold: { fontFamily: 'System', fontWeight: ('700' as any) },
    heavy: { fontFamily: 'System', fontWeight: ('800' as any) },
  },
};

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <SafeAreaProvider>
          <NavigationContainer theme={DarkTheme}>
            <AppNavigator />
          </NavigationContainer>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
};

export default App;
