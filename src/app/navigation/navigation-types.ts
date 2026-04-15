import type { NavigatorScreenParams } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type AppTabParamList = {
  home: undefined;
  dashboard: undefined;
  notifications: undefined;
};

export type AppStackParamList = {
  'main-tabs': NavigatorScreenParams<AppTabParamList>;
  settings: undefined;
  // Optional auth route starter:
  // 'auth-stack': undefined;
};

export type AppStackNavigationProp = NativeStackNavigationProp<AppStackParamList>;
export type AppTabNavigationProp = BottomTabNavigationProp<AppTabParamList>;
