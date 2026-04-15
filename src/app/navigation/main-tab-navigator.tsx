import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { AppTabParamList } from './navigation-types';
import { HomeScreen } from '@/features/home/screens/home-screen';
import { DashboardScreen } from '@/features/dashboard/screens/dashboard-screen';
import { NotificationsScreen } from '@/features/notifications/screens/notifications-screen';

const Tab = createBottomTabNavigator<AppTabParamList>();

export function MainTabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="home"
      screenOptions={{
        headerTitleAlign: 'center',
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tab.Screen
        name="home"
        component={HomeScreen}
        options={{
          title: 'Home',
          // Optional icon starter (requires icon package):
          // tabBarIcon: ({ color, size }) => (
          //   <Icon name="home-outline" size={size} color={color} />
          // ),
        }}
      />
      <Tab.Screen
        name="dashboard"
        component={DashboardScreen}
        options={{title: 'Dashboard'}}
      />
      <Tab.Screen
        name="notifications"
        component={NotificationsScreen}
        options={{title: 'Notifications'}}
      />
    </Tab.Navigator>
  );
}
