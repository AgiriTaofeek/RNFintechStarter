import React from 'react';
import { AppProviders } from './app-providers';
import { AppRouter } from './app-router';

export function AppRoot() {
  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  );
}
