import React, { type PropsWithChildren } from 'react';
import { View } from 'react-native';

export function ScreenContainer({ children }: PropsWithChildren) {
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-background px-6">
      {children}
    </View>
  );
}
