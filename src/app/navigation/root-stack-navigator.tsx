import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { AppStackParamList } from './navigation-types';
import { MainTabNavigator } from './main-tab-navigator';
import { SettingsScreen } from '@/features/settings/screens/settings-screen';

const Stack = createNativeStackNavigator<AppStackParamList>();

export function RootStackNavigator() {
  // Optional auth-flow starter:
  // const isSignedIn = false;

  return (
    <Stack.Navigator
      initialRouteName="main-tabs"
      screenOptions={{
        headerTitleAlign: 'center',
      }}
    >
      <Stack.Screen
        name="main-tabs"
        component={MainTabNavigator}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="settings"
        component={SettingsScreen}
        options={{
          title: 'Settings',
          // To switch this screen to modal presentation:
          // presentation: 'modal',
        }}
      />

      {/*
      Optional auth flow structure:
      {isSignedIn ? (
        <Stack.Screen name="main-tabs" component={MainTabNavigator} />
      ) : (
        <Stack.Screen
          name="auth-stack"
          component={AuthNavigator}
          options={{headerShown: false}}
        />
      )}
      */}
    </Stack.Navigator>
  );
}
