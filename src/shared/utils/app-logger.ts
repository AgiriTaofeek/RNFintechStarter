export function logInfo(message: string) {
  if (__DEV__) {
    // Centralized app logging so logs can later be routed to observability tools.
    console.log(`[app] ${message}`);
  }
}
