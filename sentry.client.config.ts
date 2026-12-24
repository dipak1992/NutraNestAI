import * as Sentry from '@sentry/nextjs'

// No recording, even on errors or when navigating between public and private routes.
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  sendDefaultPii: false,
  tracesSampleRate: 0,
  replaysSessionSampleRate: 0,
  replaysOnErrorSampleRate: 0,
  beforeSend(event) {
    // Allow only coarse error counts. Drop exception payloads, URLs and breadcrumbs.
    return { type: event.type, event_id: event.event_id, timestamp: event.timestamp, level: 'error', message: 'Website error' }
  },
})
