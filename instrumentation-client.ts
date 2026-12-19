import { allowed } from './app/measure'
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY
if (typeof window !== 'undefined' && key && allowed()) {
  void import('posthog-js')
    .then(({ default: client }) => {
      if (!allowed()) return
      client.init(key, {
        api_host: '/ingest',
        ui_host: 'https://us.posthog.com',
        person_profiles: 'never',
        capture_pageview: false,
        capture_pageleave: false,
        persistence: 'memory',
        autocapture: false,
        disable_session_recording: true,
        disable_surveys: true,
        capture_exceptions: false,
        disable_external_dependency_loading: true,
        before_send: (event) => {
          if (!event || !allowed() || !event.event.startsWith('web_')) return null
          const { page_path, placement, distinct_id } = event.properties
          event.properties = { page_path, placement, distinct_id, $process_person_profile: false }
          return event
        },
      })
    })
    .catch(() => {})
}
