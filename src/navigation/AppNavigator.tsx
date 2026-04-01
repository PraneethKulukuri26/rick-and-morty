import React, { useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import Icon from 'react-native-vector-icons/Ionicons';

import { RootStackParamList } from './types';
import HomeScreen from '../screens/HomeScreen';
import DetailsScreen from '../screens/DetailsScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { useAppState } from '../hooks/useAppState';
import { AppDispatch } from '../store/store';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

const HomeStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: '#202329' },
      headerTintColor: '#fff',
      headerTitleStyle: { fontWeight: 'bold' },
      contentStyle: { backgroundColor: '#202329' },
    }}
  >
    <Stack.Screen 
      name="Home" 
      component={HomeScreen} 
      options={{ title: 'Rick and Morty' }}
    />
    <Stack.Screen 
      name="Details" 
      component={DetailsScreen} 
      options={({ route }) => ({ title: route.params.character.name })}
    />
  </Stack.Navigator>
);

const FavoritesStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: '#202329' },
      headerTintColor: '#fff',
      headerTitleStyle: { fontWeight: 'bold' },
      contentStyle: { backgroundColor: '#202329' },
    }}
  >
    <Stack.Screen 
      name="Favorites" 
      component={FavoritesScreen} 
      options={{ title: 'Favorite Characters' }}
    />
    <Stack.Screen 
      name="Details" 
      component={DetailsScreen} 
      options={({ route }) => ({ title: route.params.character.name })}
    />
  </Stack.Navigator>
);

const ProfileStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: '#202329' },
      headerTintColor: '#fff',
      headerTitleStyle: { fontWeight: 'bold' },
      contentStyle: { backgroundColor: '#202329' },
    }}
  >
    <Stack.Screen 
      name="Profile" 
      component={ProfileScreen} 
      options={{ title: 'My Profile' }}
    />
  </Stack.Navigator>
);

const AppNavigator = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { appState, shouldRefresh, resetRefresh, isOffline } = useAppState();

  useEffect(() => {
    if (shouldRefresh) {
      console.log('App Navigator: Refresh triggered by lifecycle');
      resetRefresh();
    }
  }, [shouldRefresh, resetRefresh]);

  return (
    <View style={styles.container}>
      {isOffline && (
        <View style={styles.offlineBanner}>
          <Text style={styles.offlineText}>No Internet Connection - Showing Cached Data</Text>
        </View>
      )}
      <Tab.Navigator
        sceneStyle={{ backgroundColor: '#202329' }}
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#202329',
            borderTopColor: '#3c3e44',
            height: 60,
            paddingBottom: 8,
          },
          tabBarActiveTintColor: '#00ff00',
          tabBarInactiveTintColor: '#9e9e9e',
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: 'bold',
          },
        }}
      >
        <Tab.Screen 
          name="HomeTab" 
          component={HomeStack} 
          options={{ 
            title: 'Home',
            tabBarIcon: ({ focused, color }) => (
              <Icon name={focused ? 'home' : 'home-outline'} size={24} color={color} />
            ),
          }}
        />
        <Tab.Screen 
          name="FavoritesTab" 
          component={FavoritesStack} 
          options={{ 
            title: 'Favorites',
            tabBarIcon: ({ focused, color }) => (
              <Icon name={focused ? 'heart' : 'heart-outline'} size={24} color={color} />
            ),
          }}
        />
        <Tab.Screen 
          name="ProfileTab" 
          component={ProfileStack} 
          options={{ 
            title: 'Profile',
            tabBarIcon: ({ focused, color }) => (
              <Icon name={focused ? 'person' : 'person-outline'} size={24} color={color} />
            ),
          }}
        />
      </Tab.Navigator>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#202329',
  },
  tabIcon: {
    fontSize: 20,
  },
  offlineBanner: {
    backgroundColor: '#d63d2e',
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  offlineText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default AppNavigator;
