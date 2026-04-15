import React from 'react';
import { Text, View } from 'react-native';
import { Portal, PortalHost } from 'heroui-native/portal';

/**
 * Optional: add dedicated hosts for specific overlay lanes.
 * Keep this commented in `app-providers.tsx` until you need named hosts.
 */
export function OptionalNamedPortalHosts() {
  return (
    <>
      <PortalHost name="assistant-overlays" />
      <PortalHost name="critical-banner-overlays" />
    </>
  );
}

/**
 * Optional usage example for named portals.
 * This is intentionally not mounted by default in the starter.
 */
export function NamedPortalExample() {
  return (
    <Portal name="assistant-tip" hostName="assistant-overlays">
      <View className="absolute bottom-8 left-6 right-6 rounded-xl bg-surface p-4">
        <Text className="text-surface-foreground">
          Named Portal Example
        </Text>
      </View>
    </Portal>
  );
}
