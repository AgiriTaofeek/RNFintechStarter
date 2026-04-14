type AnalyticsEvent = {
  name: string;
  properties?: Record<string, unknown>;
};

export function trackEvent(event: AnalyticsEvent) {
  if (__DEV__) {
    console.log('[analytics]', event.name, event.properties ?? {});
  }
}
