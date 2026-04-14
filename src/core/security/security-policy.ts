export type SecurityPolicy = {
  requireBiometricForSensitiveActions: boolean;
  blockScreenshotsOnSensitiveScreens: boolean;
};

export const securityPolicy: SecurityPolicy = {
  requireBiometricForSensitiveActions: true,
  blockScreenshotsOnSensitiveScreens: true,
};
