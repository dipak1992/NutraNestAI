export const preference = 'mealease-analytics'
export function allowed() {
  try {
    return (
      navigator.doNotTrack !== '1' &&
      !(navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl &&
      localStorage.getItem(preference) === 'yes'
    )
  } catch {
    return false
  }
}
export function measure(event: string, path: string, source?: string) {
  if (!allowed() || !process.env.NEXT_PUBLIC_POSTHOG_KEY) return
  void import('posthog-js')
    .then(({ default: client }) => {
      if (allowed())
        client.capture(
          event,
          { page_path: path, placement: source },
          { send_instantly: true, transport: 'sendBeacon' },
        )
    })
    .catch(() => {})
}
