import React, { type PropsWithChildren } from 'react';
import { Text } from 'react-native';

export function AppTitle({ children }: PropsWithChildren) {
  return (
    <Text className="text-2xl font-semibold text-foreground">{children}</Text>
  );
}
