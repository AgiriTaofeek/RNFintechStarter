export type AppEnvironment = 'dev' | 'staging' | 'prod';

export type RuntimeConfig = {
  environment: AppEnvironment;
  apiBaseUrl: string;
};

export const runtimeConfig: RuntimeConfig = {
  environment: 'dev',
  apiBaseUrl: 'https://api.example.com',
};
