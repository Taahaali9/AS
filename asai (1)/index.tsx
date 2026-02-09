
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import * as Sentry from '@sentry/react';
import { SENTRY_DSN } from './constants';

/**
 * BABY STEPS for Sentry:
 * 1. Go to Sentry.io and sign up for a free account.
 * 2. Create a new project for your React application.
 * 3. Sentry will give you a 'DSN' key. Copy it.
 * 4. Open constants.ts and paste your DSN key into the SENTRY_DSN constant.
 */
if (SENTRY_DSN !== "PASTE_YOUR_SENTRY_DSN_KEY_HERE") {
  Sentry.init({
    dsn: SENTRY_DSN,
    integrations: [
      // We keep breadcrumbs but ensure it doesn't touch fetch.
      Sentry.breadcrumbsIntegration({
        fetch: false,
      }),
      // THE FIX: We remove Sentry.browserTracingIntegration() as it's the primary
      // cause of the fetch modification error in this secure environment.
      Sentry.replayIntegration(),
    ],
    // Performance Monitoring is now disabled, so tracesSampleRate is commented out.
    // tracesSampleRate: 1.0, 
    // Session Replay
    replaysSessionSampleRate: 0.1, // This sets the sample rate at 10%. You may want to change it to 100% while in development and then sample at a lower rate in production.
    replaysOnErrorSampleRate: 1.0, // If you're not already sampling the entire session, change the sample rate to 100% when sampling sessions where errors occur.
  });
} else {
    console.warn("Sentry DSN not configured. Error reporting is disabled. Please add your DSN to constants.ts to enable it.");
}

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(<App />);
}